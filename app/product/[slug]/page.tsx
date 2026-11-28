import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/content/products";
import { getProduct } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { ProductView } from "@/components/ProductView";
import { Reveal } from "@/components/Reveal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  return (
    <>
      <div className="container page-top">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop/">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
        <ProductView product={product} />
      </div>
      <section className="section container">
        <Reveal className="section__head">
          <h2 className="h2">You might also like</h2>
        </Reveal>
        <ul className="grid">
          {related.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 80} className="grid__item">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
