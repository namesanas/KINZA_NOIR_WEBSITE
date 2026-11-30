import { products } from "@/content/products";
import { site } from "@/content/site";
import type { CartLine } from "./types";

const money = new Intl.NumberFormat(site.currency.locale, {
  style: "currency",
  currency: site.currency.code,
  maximumFractionDigits: 0,
});

export const formatPrice = (n: number) => money.format(n);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/** "01", "02"… the product's number in the collection (its order in products.ts). */
export const productNo = (slug: string) => String(products.findIndex((p) => p.slug === slug) + 1).padStart(2, "0");

export function cartTotals(lines: CartLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
  const { flatFee, freeAbove } = site.shipping;
  const shipping = subtotal === 0 || (freeAbove > 0 && subtotal >= freeAbove) ? 0 : flatFee;
  const quoteRequired = lines.some((line) => getProduct(line.slug)?.price === null);
  return { subtotal, shipping, total: subtotal + shipping, quoteRequired };
}

/** Ink or ivory, whichever reads better on the given background colour. */
export function contrastOn(hex: string) {
  const v = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return L > 0.35 ? "#141414" : "#ECE6DA";
}
