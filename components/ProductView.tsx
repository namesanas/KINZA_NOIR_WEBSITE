"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { cartTotals, formatPrice } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { useCart } from "./CartProvider";
import { Icon } from "./Icon";
import { ProductMedia, mediaCount } from "./ProductMedia";

export function ProductView({ product }: { product: Product }) {
  const cart = useCart();
  const [colorIdx, setColorIdx] = useState(0);
  const [shot, setShot] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [needSize, setNeedSize] = useState(false);
  const [added, setAdded] = useState(false);

  const [lettering, setLettering] = useState(product.customPrint?.text ?? "");
  const printText = lettering.trim() || product.customPrint?.text;
  const quote = product.price === null;

  const color = product.colors[colorIdx];
  const shots = mediaCount(color);
  const soldOutSizes = product.soldOutSizes ?? [];
  const allSoldOut = product.soldOut || product.sizes.every((s) => soldOutSizes.includes(s));

  function addToBag(thenCheckout = false) {
    if (!size) {
      setNeedSize(true);
      document.getElementById("size-group")?.focus();
      return;
    }
    cart.add({ slug: product.slug, color: color.name, size, qty, printText });
    if (thenCheckout && !quote && !cartTotals(cart.lines).quoteRequired) {
      cart.open("checkout");
    } else {
      setAdded(true);
      setTimeout(() => setAdded(false), 1600);
      cart.open("bag");
    }
  }

  return (
    <div className="pdp">
      <div className="gallery">
        <div className={`gallery__main ${product.customPrint ? "gallery__main--custom" : ""}`} key={`${colorIdx}-${shot}`}>
          <ProductMedia product={product} color={color} index={shot} printText={printText} sizes="(max-width: 900px) 100vw, 55vw" priority />
        </div>
        {product.customPrint && <p className="preview-caption">Studio mockup · Front print preview</p>}
        {shots > 1 && <div className="gallery__thumbs" role="group" aria-label="Product views">
          {Array.from({ length: shots }).map((_, i) => (
            <button
              key={i}
              className={`thumb ${shot === i ? "is-on" : ""}`}
              onClick={() => setShot(i)}
              aria-label={`View ${i + 1}`}
              aria-pressed={shot === i}
            >
              <ProductMedia product={product} color={color} index={i} sizes="80px" />
            </button>
          ))}
        </div>}
      </div>

      <div className="pdp__info">
        <p className="kicker">{product.category} / {site.drop}</p>
        <h1 className="pdp__title">{product.name}</h1>
        <p className="price price--lg">
          {product.compareAtPrice && <s className="price__was">{formatPrice(product.compareAtPrice)}</s>}
          <span>{product.price === null ? "Price on request" : formatPrice(product.price)}</span>
        </p>
        <p className="pdp__desc">{product.description}</p>

        {product.customPrint && <div className="field print-entry">
          <label htmlFor="garment-text">Text on your garment</label>
          <input id="garment-text" maxLength={28} value={lettering} placeholder={product.customPrint.text}
            onChange={event => setLettering(event.target.value)} aria-describedby="print-hint" />
          <p id="print-hint" className="small muted">Keep the studio lettering or enter your own words. The artwork stays with the print.</p>
        </div>}

        <div className="opt">
          <p className="opt__label">
            Colour <span>{color.name}</span>
          </p>
          <div className="swatches" role="radiogroup" aria-label="Colour">
            {product.colors.map((c, i) => (
              <button
                key={c.name}
                role="radio"
                aria-checked={i === colorIdx}
                aria-label={c.name}
                className={`swatch ${i === colorIdx ? "is-on" : ""}`}
                style={{ "--c": c.hex } as React.CSSProperties}
                onClick={() => {
                  setColorIdx(i);
                  setShot(0);
                }}
              />
            ))}
          </div>
        </div>

        <div className="opt">
          <p className="opt__label">
            {quote ? "Requested size" : "Size"} {size && <span>{size}</span>}
            {!product.customPrint && <a href="#size-guide" className="opt__guide" onClick={() => document.getElementById("size-guide")?.setAttribute("open", "")}>
              <Icon name="ruler" size={16} /> Size guide
            </a>}
          </p>
          <div
            id="size-group"
            tabIndex={-1}
            className={`sizes ${needSize ? "shake" : ""}`}
            role="radiogroup"
            aria-label="Size"
          >
            {product.sizes.map((s) => {
              const out = soldOutSizes.includes(s) || product.soldOut;
              return (
                <button
                  key={s}
                  role="radio"
                  aria-checked={size === s}
                  disabled={out}
                  className={`size ${size === s ? "is-on" : ""}`}
                  onClick={() => { setSize(s); setNeedSize(false); }}
                  aria-label={out ? `${s}, sold out` : s}
                >
                  {s}
                </button>
              );
            })}
          </div>
          {needSize && <p className="field__error" role="alert">Please pick a size.</p>}
        </div>

        <div className="buy">
          <div className="qty qty--lg" role="group" aria-label="Quantity">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease">
              <Icon name="minus" />
            </button>
            <span aria-live="polite">{qty}</span>
            <button onClick={() => setQty((q) => Math.min(10, q + 1))} disabled={qty >= 10} aria-label="Increase">
              <Icon name="plus" />
            </button>
          </div>
          <button className={`btn btn--dark btn--grow ${added ? "is-done" : ""}`} onClick={() => addToBag()} disabled={allSoldOut}>
            {allSoldOut ? "Sold out" : added ? <><Icon name="check" /> Added</> : "Add to bag"}
          </button>
        </div>
        {!allSoldOut && !quote && (
          <button className="btn btn--ghost btn--block" onClick={() => addToBag(true)}>
            <Icon name="whatsapp" /> Order now on WhatsApp
          </button>
        )}

        <p className="pdp__note">{quote ? "We’ll confirm size availability and quote the finished print on WhatsApp." : site.productNote}</p>

        <div className="acc">
          <details open>
            <summary>The details</summary>
            <ul className="ticks">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </details>
          {!product.customPrint && <details id="size-guide">
            <summary>Fit &amp; sizing</summary>
            <table className="size-table">
              <caption className="sr-only">Measurements in {site.sizeGuide.unit}</caption>
              <thead>
                <tr>
                  {site.sizeGuide.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {site.sizeGuide.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((v, i) => (i === 0 ? <th key={i} scope="row">{v}</th> : <td key={i}>{v}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted small">All measurements in {site.sizeGuide.unit}. {site.sizeGuide.note}</p>
          </details>}
          {!quote && <details>
            <summary>Shipping &amp; swaps</summary>
            <p>{site.shipping.note}</p>
            {site.shipping.freeAbove > 0 && <p>Free shipping on orders of {formatPrice(site.shipping.freeAbove)} or more.</p>}
            <p>{site.returns}</p>
          </details>}
        </div>
      </div>
    </div>
  );
}
