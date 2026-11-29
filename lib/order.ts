import { site } from "@/content/site";
import { cartTotals, formatPrice, getProduct } from "./catalog";
import type { CartLine, Customer } from "./types";

export function makeOrderId(date = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  const stamp = `${String(date.getFullYear()).slice(2)}${p(date.getMonth() + 1)}${p(date.getDate())}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `KN-${stamp}-${rand}`;
}

/** The text that lands in your WhatsApp. Edit the wording here if you like. */
export function buildOrderMessage(lines: CartLine[], c: Customer, orderId: string) {
  const { subtotal, shipping, total } = cartTotals(lines);
  const items = lines
    .map((l, i) => {
      const p = getProduct(l.slug);
      if (!p) return "";
      return `${i + 1}. ${p.name}\n   ${l.color} · Size ${l.size} · Qty ${l.qty} · ${formatPrice(p.price * l.qty)}`;
    })
    .filter(Boolean)
    .join("\n");

  return [
    `Hi ${site.name}! I'd like to place an order.`,
    ``,
    `*Order ${orderId}*`,
    items,
    ``,
    `Subtotal: ${formatPrice(subtotal)}`,
    `Shipping: ${shipping === 0 ? "Free" : formatPrice(shipping)}`,
    `*Total: ${formatPrice(total)}*`,
    ``,
    `*Deliver to*`,
    `${c.name}`,
    `${c.phone}`,
    `${c.address}`,
    `${c.city} - ${c.pincode}`,
    ``,
    `Payment: ${c.payment}`,
    c.note.trim() ? `Note: ${c.note.trim()}` : "",
  ]
    .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
    .join("\n")
    .trim();
}

export function whatsappUrl(message: string, backup = false) {
  const number = backup ? site.backupWhatsappNumber : site.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
