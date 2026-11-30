import Link from "next/link";
import { products } from "@/content/products";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { CustomStudio } from "@/components/CustomStudio";

export const metadata: Metadata = { title: "Custom print studio", description: "Plan a custom tee and share your print brief with KINZA NOIR." };

export default function CustomPage() {
  return (
    <section className="container collection-page">
      <header className="page-intro">
        <p className="overline ruled">{site.studio.label}</p>
        <h1 className="editorial">{site.studio.pageTitle[0]} <em>{site.studio.pageTitle[1]}</em></h1>
        <p>{site.studio.intro}</p>
      </header>
      <nav className="studio-garments" aria-label="Personalise a collection design">
        {products.filter(product => product.customPrint).map(product => (
          <Link key={product.slug} href={`/product/${product.slug}/`}>{product.name}</Link>
        ))}
      </nav>
      <h2 className="brief-title">Design your own tee</h2>
      <CustomStudio />
    </section>
  );
}
