import { site } from "@/content/site";
import { cartTotals, formatPrice, getProduct } from "./catalog";
import type { CartLine, Customer } from "./types";

export function makeOrderId(date = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  const stamp = `${String(date.getFullYear()).slice(2)}${p(date.getMonth() + 1)}${p(date.getDate())}`;
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `KN-${stamp}-${rand}`;
}

function itemSummary(lines: CartLine[]) {
  return lines.flatMap((line, index) => {
    const product = getProduct(line.slug);
    if (!product) return [];
    const price = product.price === null ? "Price to confirm" : formatPrice(product.price * line.qty);
    const text = line.printText ?? product.customPrint?.text;
    return [
      `${index + 1}. ${product.name}`,
      `   ${line.color} · Size ${line.size} · Qty ${line.qty} · ${price}`,
      ...(text ? [`   Print text: ${text}`] : []),
    ];
  }).join("\n");
}

export function buildQuoteMessage(lines: CartLine[]) {
  return [
    "Hi KINZA NOIR! Could you quote these pieces for me?",
    itemSummary(lines),
    "Please confirm size availability, the finished price and shipping.",
  ].join("\n\n");
}

export function buildOrderMessage(lines: CartLine[], c: Customer, orderId: string) {
  const { subtotal, shipping, total, quoteRequired } = cartTotals(lines);
  if (quoteRequired) return buildQuoteMessage(lines);
  const items = itemSummary(lines);

  return [
    site.ordering.greeting,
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

export function whatsappUrl(message = "") {
  const chat = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${chat}?text=${encodeURIComponent(message)}` : chat;
}
