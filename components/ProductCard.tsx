import Link from "next/link";
import { formatPrice, productNo } from "@/lib/catalog";
import type { Product } from "@/lib/types";
import { ProductMedia } from "./ProductMedia";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const color = product.colors[0];
  const soldOut = product.soldOut || product.sizes.every((s) => product.soldOutSizes?.includes(s));
  return (
    <Link href={`/product/${product.slug}/`} className={`card ${soldOut ? "is-soldout" : ""}`}>
      <div className="card__media">
        <span className="card__no">No. {productNo(product.slug)}</span>
        <div className="card__face card__face--front">
          <ProductMedia product={product} color={color} index={0} priority={priority} />
        </div>
        <div className="card__face card__face--back">
          <ProductMedia product={product} color={color} index={1} />
        </div>
        {(product.badge || soldOut) && <span className="badge">{soldOut ? "Sold out" : product.badge}</span>}
        <span className="card__cta" aria-hidden="true">
          Take a look
        </span>
      </div>
      <div className="card__info">
        <h3 className="card__name">{product.name}</h3>
        <p className="price">
          {product.compareAtPrice && <s className="price__was">{formatPrice(product.compareAtPrice)}</s>}
          <span>{formatPrice(product.price)}</span>
        </p>
      </div>
      <p className="card__meta">
        {product.colors.length > 1 ? (
          <>
            <span className="dots" aria-hidden="true">
              {product.colors.map((c) => (
                <span key={c.name} className="dot" style={{ background: c.hex }} />
              ))}
            </span>
            {product.colors.length} colours
          </>
        ) : (
          color.name
        )}
      </p>
    </Link>
  );
}
