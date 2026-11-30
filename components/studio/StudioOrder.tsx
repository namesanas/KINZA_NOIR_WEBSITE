"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { studio, type StudioColour, type StudioGarment, type StudioSide } from "@/content/studio";
import { formatPrice } from "@/lib/catalog";
import { sendToHq } from "@/lib/hq";
import { makeOrderId, whatsappUrl } from "@/lib/order";
import type { Layer, Quantities, studioPrice } from "@/lib/studio";
import { renderMockup, renderPrintFile } from "@/lib/studio-export";
import { Icon } from "../Icon";
import { Turnstile } from "../Turnstile";

const DETAILS_KEY = "kinza-noir-details-v1";
const MAX_FILES = 10;

type Price = ReturnType<typeof studioPrice>;
type Details = { name: string; phone: string; address: string; city: string; pincode: string; payment: string; note: string };

export function StudioOrder({
  garment,
  colour,
  layers,
  qty,
  setQty,
  price,
  files,
  warnings,
  onBack,
}: {
  garment: StudioGarment;
  colour: StudioColour;
  layers: Layer[];
  qty: Quantities;
  setQty: (q: Quantities) => void;
  price: Price;
  files: Map<string, File>;
  warnings: number;
  onBack: () => void;
}) {
  const [d, setD] = useState<Details>({ name: "", phone: "", address: "", city: "", pincode: "", payment: site.payments[0], note: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Details | "sizes", string>>>({});
  const [busy, setBusy] = useState("");
  const [formError, setFormError] = useState("");
  const [bot, setBot] = useState("");
  const [done, setDone] = useState<{ ref: string; url: string; saved: boolean; mockups: { name: string; url: string }[] } | null>(null);
  const needsBot = site.hq.sendOrdersToHq && Boolean(site.hq.turnstileSiteKey);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DETAILS_KEY) ?? "null");
      if (saved) setD((x) => ({ ...x, ...saved, note: "" }));
    } catch {}
  }, []);

  const field = (k: keyof Details) => ({
    id: `so-${k}`,
    value: d[k],
    "aria-invalid": errors[k] ? true : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setD((x) => ({ ...x, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    },
  });

  function validate() {
    const er: typeof errors = {};
    if (price.pieces < 1) er.sizes = "Add at least one piece in a size.";
    if (d.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^(?:91)?\d{10}$/.test(d.phone.replace(/[\s()+-]/g, ""))) er.phone = "Enter a 10-digit mobile number.";
    if (d.address.trim().length < 8) er.address = "Please enter your full address.";
    if (d.city.trim().length < 2) er.city = "Enter your city.";
    if (!/^\d{6}$/.test(d.pincode.trim())) er.pincode = "PIN code is 6 digits.";
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) document.getElementById(first === "sizes" ? "so-sizes" : `so-${first}`)?.focus();
    return !first;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !validate()) return;
    if (needsBot && !bot) return setFormError("Please complete the security check above the button.");
    setFormError("");
    const { note: _n, ...keep } = d;
    localStorage.setItem(DETAILS_KEY, JSON.stringify({ name: keep.name, phone: keep.phone, address: keep.address, city: keep.city, pincode: keep.pincode, payment: keep.payment }));

    // 1) files: mockups, print files, then the customer's original uploads
    setBusy("Preparing your design files…");
    const sides = (["front", "back"] as StudioSide[]).filter((s) => layers.some((l) => garment.areas.find((a) => a.id === l.areaId)?.side === s));
    const out: File[] = [];
    const mockups: { name: string; url: string }[] = [];
    try {
      for (const s of sides) {
        const blob = await renderMockup(garment, colour.id, s, layers);
        const name = `mockup-${garment.id}-${colour.id}-${s}.jpg`;
        out.push(new File([blob], name, { type: "image/jpeg" }));
        mockups.push({ name, url: URL.createObjectURL(blob) });
      }
      for (const a of price.used) {
        const blob = await renderPrintFile(a, layers);
        out.push(new File([blob], `print-${a.id}-${a.cmW}x${a.cmH}cm-200dpi.png`, { type: "image/png" }));
      }
    } catch {
      setBusy("");
      return setFormError("We couldn't prepare your design files. Please try again, or send your idea on WhatsApp.");
    }
    const originals = [...new Set(layers.flatMap((l) => (l.kind === "image" ? [l.fileKey] : [])))].map((k) => files.get(k)).filter((f): f is File => Boolean(f));
    for (const f of originals) if (out.length < MAX_FILES) out.push(f);
    const big = out.reduce((s, f) => s + f.size, 0);

    // 2) order → HQ, then WhatsApp
    setBusy(big > 8 * 1024 * 1024 ? "Uploading your design (large files take a moment)…" : "Placing your order…");
    let ref = makeOrderId();
    const paise = (r: number) => Math.round(r * 100);
    const areas = price.used.map((a) => `${a.label} (${a.cmW}×${a.cmH} cm)`);
    const elements = layers.map((l) => {
      const a = garment.areas.find((x) => x.id === l.areaId)!;
      if (l.kind === "text") return `${a.label}: text “${l.text.replace(/\n/g, " / ")}”`;
      if (l.kind === "image") return `${a.label}: image ${l.name}`;
      return `${a.label}: ${l.graphic} graphic`;
    });
    const discountShare = price.gross ? price.subtotal / price.gross : 1;
    const payload = {
      external_ref: ref,
      kind: "custom" as const,
      customer: { name: d.name.trim(), phone: d.phone.trim() },
      ship_to: { line1: d.address.trim(), city: d.city.trim(), pincode: d.pincode.trim() },
      payment_method: d.payment,
      note: d.note.trim(),
      lines: price.lines.map((l) => ({
        slug: `studio-${garment.id}`,
        listing_id: `studio/${garment.id}/${colour.id}/${l.size}`,
        title: `Custom ${garment.name.toLowerCase()} (print studio)`,
        colour: colour.name,
        size: l.size,
        qty: l.qty,
        unit_price_paise: paise(Math.round(l.unit * discountShare)),
        custom: { garment: garment.name, method: studio.method, areas, elements: elements.slice(0, 20) },
      })),
      subtotal_paise: paise(price.subtotal),
      shipping_paise: paise(price.shipping),
      total_paise: paise(price.total),
    };
    const r = await sendToHq(payload, { turnstile: bot, files: out });
    setBusy("");
    if (r.status === "failed") {
      setBot("");
      return setFormError(r.message);
    }
    if (r.status === "saved") ref = r.ref;

    const message = [
      `Hi KINZA NOIR! I designed a custom piece in the print studio.`,
      ``,
      `*Custom order ${ref}*`,
      `${garment.name} · ${colour.name}`,
      `Print: ${areas.join(", ")}`,
      `Sizes: ${price.lines.map((l) => `${l.size} × ${l.qty}`).join(", ")}`,
      price.discount ? `Bulk discount: −${formatPrice(price.discount)}` : "",
      `Shipping: ${price.shipping === 0 ? "Free" : formatPrice(price.shipping)}`,
      `*Total: ${formatPrice(price.total)}*`,
      ``,
      `*Deliver to*`,
      d.name.trim(),
      d.phone.trim(),
      d.address.trim(),
      `${d.city.trim()} - ${d.pincode.trim()}`,
      ``,
      `Payment: ${d.payment}`,
      d.note.trim() ? `Note: ${d.note.trim()}` : "",
      r.status === "saved" ? `My design files were sent with the order.` : `I'll attach my design here.`,
    ]
      .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
      .join("\n");
    setDone({ ref, url: whatsappUrl(message), saved: r.status === "saved", mockups });
  }

  if (done) {
    return (
      <section className="studio__section sent">
        <div className="sent__mark" aria-hidden="true">
          <Icon name="check" />
        </div>
        <p className="eyebrow">Custom order {done.ref}</p>
        <h3 className="sent__title">{done.saved ? "Your design is with the studio." : "Almost there."}</h3>
        <p className="muted">
          {done.saved
            ? "Now send the order on WhatsApp so we can confirm payment, check the artwork with you and start printing."
            : "Send the order on WhatsApp and attach your design pictures below so we can check the artwork with you."}
        </p>
        <a className="btn btn--wa btn--block" href={done.url} target="_blank" rel="noopener">
          <Icon name="whatsapp" /> Send on WhatsApp
        </a>
        <div className="mockups">
          {done.mockups.map((m) => (
            <a key={m.name} href={m.url} download={m.name} className="mockup">
              <img src={m.url} alt="Your design on the garment" />
              <span>Save picture</span>
            </a>
          ))}
        </div>
        <p className="muted small">{studio.copy.orderNote}</p>
      </section>
    );
  }

  return (
    <form className="studio__section form" onSubmit={submit} noValidate>
      <h3 className="studio__h" id="so-sizes" tabIndex={-1}>
        Sizes and quantities
      </h3>
      <div className="size-qty">
        {garment.sizes.map((s) => (
          <label key={s} className="size-qty__cell">
            <span>
              {s}
              {studio.sizeExtra[s] ? <small> +{formatPrice(studio.sizeExtra[s])}</small> : null}
            </span>
            <input
              type="number"
              min={0}
              max={999}
              inputMode="numeric"
              value={qty[s] ?? ""}
              placeholder="0"
              onChange={(e) => {
                const n = Math.max(0, Math.min(999, Math.floor(Number(e.target.value) || 0)));
                setQty({ ...qty, [s]: n });
                if (errors.sizes) setErrors((er) => ({ ...er, sizes: undefined }));
              }}
            />
          </label>
        ))}
      </div>
      {errors.sizes && <p className="field__error">{errors.sizes}</p>}
      <p className="muted small">
        Ordering for a team or event? {studio.bulk.map((b) => `${b.from}+ pieces: ${b.percent}% off`).join(" · ")}.
      </p>

      <dl className="totals">
        {price.lines.map((l) => (
          <div key={l.size}>
            <dt>
              {l.size} × {l.qty} @ {formatPrice(l.unit)}
            </dt>
            <dd>{formatPrice(l.total)}</dd>
          </div>
        ))}
        {price.discount > 0 && (
          <div>
            <dt>Bulk discount ({price.tier?.percent}%)</dt>
            <dd>−{formatPrice(price.discount)}</dd>
          </div>
        )}
        <div>
          <dt>Shipping</dt>
          <dd>{price.pieces === 0 ? "–" : price.shipping === 0 ? "Free" : formatPrice(price.shipping)}</dd>
        </div>
        <div className="totals__grand">
          <dt>Total</dt>
          <dd>{formatPrice(price.total)}</dd>
        </div>
      </dl>
      {warnings > 0 && (
        <p className="quality quality--fair">
          <i aria-hidden /> Your design has {warnings} print warning{warnings > 1 ? "s" : ""}.{" "}
          <button type="button" className="link-btn" onClick={onBack}>
            Review them
          </button>
        </p>
      )}

      <h3 className="studio__h">Delivery</h3>
      <Field label="Full name" error={errors.name} k="name">
        <input {...field("name")} autoComplete="name" />
      </Field>
      <Field label="Mobile number" error={errors.phone} k="phone">
        <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" />
      </Field>
      <Field label="Address" error={errors.address} k="address">
        <textarea {...field("address")} rows={2} autoComplete="street-address" />
      </Field>
      <div className="form__row">
        <Field label="City" error={errors.city} k="city">
          <input {...field("city")} autoComplete="address-level2" />
        </Field>
        <Field label="PIN code" error={errors.pincode} k="pincode">
          <input {...field("pincode")} inputMode="numeric" maxLength={6} autoComplete="postal-code" />
        </Field>
      </div>
      <fieldset className="pay">
        <legend>Payment</legend>
        {site.payments.map((p) => (
          <label key={p} className={`pay__opt ${d.payment === p ? "is-on" : ""}`}>
            <input type="radio" name="so-payment" value={p} checked={d.payment === p} onChange={() => setD((x) => ({ ...x, payment: p }))} />
            <span>{p}</span>
          </label>
        ))}
      </fieldset>
      <Field label="Note (optional)" k="note">
        <input {...field("note")} placeholder="Event date, colour matching, anything else…" />
      </Field>
      {needsBot && <Turnstile siteKey={site.hq.turnstileSiteKey} onToken={setBot} />}
      {formError && (
        <p className="form__error" role="alert">
          {formError}
        </p>
      )}
      <button className="btn btn--wa btn--block" type="submit" disabled={Boolean(busy)} aria-busy={Boolean(busy)}>
        <Icon name="whatsapp" /> {busy || `Place order · ${formatPrice(price.total)}`}
      </button>
      <button type="button" className="link-btn" onClick={onBack}>
        ← Back to design
      </button>
      <p className="muted small">{studio.copy.orderNote}</p>
    </form>
  );
}

function Field({ label, error, k, children }: { label: string; error?: string; k: string; children: React.ReactNode }) {
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={`so-${k}`}>{label}</label>
      {children}
      {error && <p className="field__error">{error}</p>}
    </div>
  );
}
