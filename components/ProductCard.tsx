import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { ProductMedia } from "./ProductMedia";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const color = product.colors[0];
  const soldOut = product.soldOut || product.sizes.every(s => product.soldOutSizes?.includes(s));
  const first = !color.images?.length && product.print.back ? 1 : 0;
  const alternate = color.images?.length ? color.images.length > 1 : Boolean(product.print.back);
  return (
    <Link href={`/product/${product.slug}/`} className={`product-card ${alternate ? "has-alternate" : ""}`}>
      <div className="product-tile">
        <div className="product-face"><ProductMedia product={product} color={color} index={first} priority={priority} /></div>
        {alternate && <div className="product-face alternate" aria-hidden="true"><ProductMedia product={product} color={color} index={first ? 0 : 1} /></div>}
        {soldOut && <span className="stock-label">Sold out</span>}
      </div>
      <div className="product-card__category">{product.category}</div>
      <h3>{product.name}</h3>
      <p className="price"><span>{product.price === null ? "Price on request" : formatPrice(product.price)}</span>{product.compareAtPrice && <s className="price__was">{formatPrice(product.compareAtPrice)}</s>}</p>
      <p className="product-colours"><span className="dots" aria-hidden="true">{product.colors.map(c => <i key={c.name} style={{ backgroundColor: c.hex }} />)}</span>{product.colors.map(c => c.name).join(" / ")}</p>
    </Link>
  );
}
