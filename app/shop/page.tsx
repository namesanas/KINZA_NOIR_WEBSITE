import type { Metadata } from "next";
import { site } from "@/content/site";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = { title: "Shop the collection" };

export default function ShopPage() {
  return (
    <section className="container collection-page">
      <header className="page-intro">
        <p className="overline ruled">{site.shop.kicker}</p>
        <h1 className="editorial">{site.shop.title}</h1>
        <p>{site.shop.text}</p>
      </header>
      <ShopGrid />
    </section>
  );
}
