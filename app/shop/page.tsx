import type { Metadata } from "next";
import { site } from "@/content/site";
import { Accent } from "@/components/Accent";
import { ShopGrid } from "@/components/ShopGrid";
import { SpinBadge } from "@/components/SpinBadge";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <>
      <section className="shop-hero">
        <div className="container shop-hero__inner">
          <div>
            <p className="kicker kicker--light">
              <Accent text={site.shop.kicker} />
            </p>
            <h1 className="display display--lg">{site.shop.title}</h1>
            <p className="shop-hero__intro">{site.shop.text}</p>
          </div>
          <SpinBadge text={site.hero.badgeText} size={120} className="shop-hero__badge" />
        </div>
      </section>
      <section className="section section--tight container">
        <ShopGrid />
      </section>
    </>
  );
}
