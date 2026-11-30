import Link from "next/link";
import { products } from "@/content/products";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { studio } from "@/content/studio";
import { StudioEditor } from "@/components/studio/StudioEditor";

export const metadata: Metadata = {
  title: "Custom print studio",
  description: "Design your own tee, hoodie, sweatshirt, polo or varsity jacket: your artwork, words and graphics, printed by KINZA NOIR.",
};

export default function CustomPage() {
  return (
    <section className="container collection-page">
      <header className="page-intro">
        <p className="overline ruled">{site.studio.label}</p>
        <h1 className="editorial">
          {site.studio.pageTitle[0]} <em>{site.studio.pageTitle[1]}</em>
        </h1>
        <p>{studio.copy.intro}</p>
      </header>
      <h2 className="brief-title">{studio.copy.title}</h2>
      <StudioEditor />
      <nav className="studio-garments" aria-label="Personalise a collection design">
        <span className="muted small">Or add your words to a collection design:</span>
        {products.filter((product) => product.customPrint).map((product) => (
          <Link key={product.slug} href={`/product/${product.slug}/`}>
            {product.name}
          </Link>
        ))}
      </nav>
    </section>
  );
}
