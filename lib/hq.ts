/**
 * Sends a checkout to KINZA HQ through the website's own server (/api/order).
 * Never throws: if HQ isn't connected yet or can't be reached, the caller
 * simply carries on with WhatsApp.
 */
import { site } from "@/content/site";
import { cartTotals, getProduct } from "./catalog";
import { makeOrderId } from "./order";
import type { CartLine, Customer } from "./types";

export type HqResult =
  | { status: "saved"; ref: string }
  | { status: "skipped" } // HQ connection off or not configured yet
  | { status: "failed"; message: string }; // real problem the customer should see

const paise = (rupees: number) => Math.round(rupees * 100);

export function orderPayload(lines: CartLine[], c: Customer, ref: string, kind: "order" | "quote" | "custom" = "order") {
  const t = cartTotals(lines);
  return {
    external_ref: ref,
    kind,
    customer: { name: c.name.trim(), phone: c.phone.trim() },
    ship_to: { line1: c.address.trim(), city: c.city.trim(), pincode: c.pincode.trim() },
    payment_method: c.payment,
    note: c.note.trim(),
    lines: lines.map((l) => {
      const p = getProduct(l.slug);
      return {
        listing_id: `${l.slug}/${l.color}/${l.size}`,
        slug: l.slug,
        title: p?.name ?? l.slug,
        colour: l.color,
        size: l.size,
        qty: l.qty,
        unit_price_paise: p?.price == null ? undefined : paise(p.price),
        print_text: l.printText ?? p?.customPrint?.text,
      };
    }),
    subtotal_paise: t.quoteRequired ? undefined : paise(t.subtotal),
    shipping_paise: t.quoteRequired ? undefined : paise(t.shipping),
    total_paise: t.quoteRequired ? undefined : paise(t.total),
  };
}

/**
 * Posts the order. If someone else already used the same order number today
 * (very rare), it retries once with a new number and returns that number.
 */
export async function sendToHq(
  payload: ReturnType<typeof orderPayload> | Record<string, unknown>,
  opts: { turnstile?: string; files?: File[] } = {},
): Promise<HqResult> {
  if (!site.hq.sendOrdersToHq) return { status: "skipped" };
  let body = { ...payload } as Record<string, unknown>;
  for (let attempt = 0; attempt < 2; attempt++) {
    const form = new FormData();
    form.set("payload", JSON.stringify(body));
    if (opts.turnstile) form.set("turnstile", opts.turnstile);
    for (const f of opts.files ?? []) form.append("artwork", f, f.name);
    let res: Response;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 30000);
      res = await fetch("/api/order", { method: "POST", body: form, signal: ctrl.signal });
      clearTimeout(timer);
    } catch {
      return { status: "skipped" }; // offline / server unreachable → WhatsApp still works
    }
    if (res.ok) {
      const data = (await res.json()) as { ref: string };
      return { status: "saved", ref: data.ref };
    }
    if (res.status === 503 || res.status === 404 || res.status === 405) return { status: "skipped" }; // not set up yet (or local preview)
    const err = (await res.json().catch(() => ({}))) as { error?: string; message?: string };
    if (err.error === "ref_taken" && attempt === 0) {
      body = { ...body, external_ref: makeOrderId() };
      continue;
    }
    if (res.status >= 500) return { status: "skipped" };
    return { status: "failed", message: err.message || "We couldn't send your order. Please check your details and try again." };
  }
  return { status: "skipped" };
}
