"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { cartTotals, formatPrice, getProduct } from "@/lib/catalog";
import { buildOrderMessage, buildQuoteMessage, makeOrderId, whatsappUrl } from "@/lib/order";
import { orderPayload, sendToHq } from "@/lib/hq";
import type { Customer } from "@/lib/types";
import { useCart } from "./CartProvider";
import { ProductMedia } from "./ProductMedia";
import { Icon } from "./Icon";
import { Turnstile } from "./Turnstile";

const DETAILS_KEY = "kinza-noir-details-v1";
const emptyCustomer: Customer = {
  name: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
  payment: site.payments[0],
  note: "",
};

export function CartDrawer() {
  const cart = useCart();
  const { lines, isOpen } = cart;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [sent, setSent] = useState<{ id: string; url: string; saved: boolean } | null>(null);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const [botToken, setBotToken] = useState("");
  const needsBotCheck = site.hq.sendOrdersToHq && Boolean(site.hq.turnstileSiteKey);
  const totals = cartTotals(lines);
  const view = totals.quoteRequired && cart.view === "checkout" ? "bag" : cart.view;

  // Remember the customer's details in this browser for next time.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DETAILS_KEY) ?? "null");
      if (saved) setCustomer({ ...emptyCustomer, ...saved, note: "" });
    } catch {}
  }, []);

  useEffect(() => {
    if (isOpen) {
      lastFocus.current = document.activeElement as HTMLElement;
      document.body.classList.add("no-scroll");
      requestAnimationFrame(() => closeRef.current?.focus());
    } else {
      document.body.classList.remove("no-scroll");
      lastFocus.current?.focus?.();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cart.close();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, cart]);

  const field = (k: keyof Customer) => ({
    id: `f-${k}`,
    value: customer[k],
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setCustomer((c) => ({ ...c, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    },
  });

  function validate() {
    const er: typeof errors = {};
    if (customer.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^(?:91)?\d{10}$/.test(customer.phone.replace(/[\s()+-]/g, ""))) er.phone = "Enter a 10-digit mobile number.";
    if (customer.address.trim().length < 8) er.address = "Please enter your full address.";
    if (customer.city.trim().length < 2) er.city = "Enter your city.";
    if (!/^\d{6}$/.test(customer.pincode.trim())) er.pincode = "PIN code is 6 digits.";
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) document.getElementById(`f-${first}`)?.focus();
    return !first;
  }

  async function sendOrder(e: React.FormEvent) {
    e.preventDefault();
    if (sending || !validate()) return;
    setFormError("");
    const { note: _note, ...keep } = customer;
    localStorage.setItem(DETAILS_KEY, JSON.stringify(keep));
    let id = makeOrderId();

    // HQ connection off: straight to WhatsApp, as before.
    if (!site.hq.sendOrdersToHq) {
      const url = whatsappUrl(buildOrderMessage(lines, customer, id));
      window.open(url, "_blank", "noopener");
      setSent({ id, url, saved: false });
      cart.setView("sent");
      return;
    }

    if (needsBotCheck && !botToken) {
      setFormError("Please complete the security check above the button.");
      return;
    }
    setSending(true);
    const r = await sendToHq(orderPayload(lines, customer, id), { turnstile: botToken });
    setSending(false);
    if (r.status === "failed") {
      setFormError(r.message);
      setBotToken("");
      return;
    }
    if (r.status === "saved") id = r.ref;
    // The customer taps the WhatsApp button themselves (browsers block pop-ups opened after a wait).
    setSent({ id, url: whatsappUrl(buildOrderMessage(lines, customer, id)), saved: r.status === "saved" });
    cart.setView("sent");
  }

  function finish() {
    cart.clear();
    setSent(null);
    setCustomer((c) => ({ ...c, note: "" }));
    cart.close();
  }

  const title = view === "checkout" ? "Where should we send it?" : view === "sent" ? "Almost yours" : "Your bag";

  return (
    <div className={`drawer ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen}>
      <div className="drawer__backdrop" onClick={cart.close} />
      <div
        ref={panelRef}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        inert={!isOpen}
      >
        <header className="drawer__head">
          {view === "checkout" ? (
            <button className="icon-btn" onClick={() => cart.setView("bag")} aria-label="Back to bag">
              <Icon name="arrow-left" />
            </button>
          ) : (
            <span className="drawer__spacer" />
          )}
          <h2 id="drawer-title" className="drawer__title">
            {title}
            {view === "bag" && lines.length > 0 && <span className="drawer__count">{cart.count}</span>}
          </h2>
          <button ref={closeRef} className="icon-btn" onClick={cart.close} aria-label="Close">
            <Icon name="close" />
          </button>
        </header>

        {view === "bag" && (
          <div className="drawer__body view-in" key="bag">
            {lines.length === 0 ? (
              <div className="empty">
                <p className="empty__title">Nothing in here yet.</p>
                <p className="muted">Choose a piece, then pick your colour and size.</p>
                <Link href="/shop/" className="btn btn--dark" onClick={cart.close}>
                  Shop the collection
                </Link>
              </div>
            ) : (
              <ul className="lines">
                {lines.map((l, i) => {
                  const p = getProduct(l.slug);
                  if (!p) return null;
                  const color = p.colors.find((c) => c.name === l.color) ?? p.colors[0];
                  return (
                    <li className="line" key={JSON.stringify([l.slug, l.color, l.size, l.printText])}>
                      <Link href={`/product/${p.slug}/`} className="line__media" onClick={cart.close}>
                        <ProductMedia product={p} color={color} sizes="96px" printText={l.printText} />
                      </Link>
                      <div className="line__info">
                        <Link href={`/product/${p.slug}/`} className="line__name" onClick={cart.close}>
                          {p.name}
                        </Link>
                        <p className="line__meta">
                          {l.color} · {l.size}
                        </p>
                        {l.printText && <p className="line__meta line__print">Print: {l.printText}</p>}
                        <div className="line__row">
                          <div className="qty" role="group" aria-label={`Quantity for ${p.name}`}>
                            <button onClick={() => cart.setQty(i, l.qty - 1)} disabled={l.qty <= 1} aria-label="Decrease">
                              <Icon name="minus" />
                            </button>
                            <span aria-live="polite">{l.qty}</span>
                            <button onClick={() => cart.setQty(i, l.qty + 1)} disabled={l.qty >= 10} aria-label="Increase">
                              <Icon name="plus" />
                            </button>
                          </div>
                          <span className="line__price">{p.price === null ? "Price on request" : formatPrice(p.price * l.qty)}</span>
                        </div>
                        <button className="link-btn" onClick={() => cart.remove(i)}>
                          Remove
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {view === "checkout" && (
          <form id="checkout" className="drawer__body view-in form" onSubmit={sendOrder} noValidate key="checkout">
            <p className="muted small">No account, no card details. We'll confirm everything with you on WhatsApp.</p>
            <Field label="Full name" error={errors.name} k="name">
              <input {...field("name")} autoComplete="name" />
            </Field>
            <Field label="Mobile number" error={errors.phone} k="phone">
              <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" />
            </Field>
            <Field label="Address" error={errors.address} k="address">
              <textarea {...field("address")} rows={3} autoComplete="street-address" />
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
                <label key={p} className={`pay__opt ${customer.payment === p ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value={p}
                    checked={customer.payment === p}
                    onChange={() => setCustomer((c) => ({ ...c, payment: p }))}
                  />
                  <span>{p}</span>
                </label>
              ))}
            </fieldset>
            <Field label="Note (optional)" k="note">
              <input {...field("note")} placeholder="Gift wrap, delivery time…" />
            </Field>
            {needsBotCheck && <Turnstile siteKey={site.hq.turnstileSiteKey} onToken={setBotToken} />}
            {formError && (
              <p className="form__error" role="alert">
                {formError}
              </p>
            )}
          </form>
        )}

        {view === "sent" && sent && (
          <div className="drawer__body view-in sent" key="sent">
            <div className="sent__mark" aria-hidden="true">
              <Icon name="check" />
            </div>
            <p className="eyebrow">Order {sent.id}</p>
            <h3 className="sent__title">{sent.saved ? "We've got your order." : "Send your order in the chat."}</h3>
            <p className="muted">
              {sent.saved
                ? "Now send it to us on WhatsApp so we can confirm payment and shipping. Your order is written out for you."
                : "We've written your order out in WhatsApp. Send it and we'll reply to sort payment and shipping."}
            </p>
            <a className={`btn ${sent.saved ? "btn--wa" : "btn--ghost"}`} href={sent.url} target="_blank" rel="noopener">
              <Icon name="whatsapp" /> {sent.saved ? "Send on WhatsApp" : "Reopen order on WhatsApp"}
            </a>
            <button className="btn btn--dark" onClick={finish}>
              Sent it. Clear my bag
            </button>
          </div>
        )}

        {view !== "sent" && lines.length > 0 && (
          <footer className="drawer__foot">
            {totals.quoteRequired ? (
              <>
                <p className="small muted">The studio will confirm availability, pricing and shipping for your whole bag.</p>
                <a className="btn btn--wa btn--block" href={whatsappUrl(buildQuoteMessage(lines))} target="_blank" rel="noopener">
                  <Icon name="whatsapp" /> Request a quote on WhatsApp
                </a>
              </>
            ) : (
              <>
                <dl className="totals">
                  <div>
                    <dt>Subtotal</dt>
                    <dd>{formatPrice(totals.subtotal)}</dd>
                  </div>
                  <div>
                    <dt>Shipping</dt>
                    <dd>{totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}</dd>
                  </div>
                  <div className="totals__grand">
                    <dt>Total</dt>
                    <dd>{formatPrice(totals.total)}</dd>
                  </div>
                </dl>
                {site.shipping.freeAbove > 0 && totals.shipping > 0 && (
                  <p className="hint">
                    Add {formatPrice(site.shipping.freeAbove - totals.subtotal)} more for free shipping.
                  </p>
                )}
                {view === "bag" ? (
                  <button key="continue" type="button" className="btn btn--dark btn--block" onClick={event => { event.preventDefault(); cart.setView("checkout"); }}>
                    Continue to checkout
                  </button>
                ) : (
                  <button key="submit-order" className="btn btn--wa btn--block" type="submit" form="checkout" disabled={sending} aria-busy={sending}>
                    <Icon name="whatsapp" /> {sending ? "Placing your order…" : site.hq.sendOrdersToHq ? "Place order" : "Send order on WhatsApp"}
                  </button>
                )}
              </>
            )}
          </footer>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  k,
  children,
}: {
  label: string;
  error?: string;
  k: keyof Customer;
  children: React.ReactNode;
}) {
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      {children}
      {error && (
        <p className="field__error" id={`e-${k}`}>
          {error}
        </p>
      )}
    </div>
  );
}
