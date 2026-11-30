import Image from "next/image";
import Link from "next/link";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { TeeArt } from "@/components/TeeArt";

export default function Home() {
  const featured = products.filter(product => product.featured);
  return (
    <>
      <section className="campaign" aria-labelledby="campaign-title">
        <div className="campaign__copy">
          <p className="overline ruled">{site.hero.kicker}</p>
          <h1 id="campaign-title">{site.hero.headline[0]}<br /><em>{site.hero.headline[1]}</em></h1>
          <p className="campaign__intro">{site.hero.text}</p>
          <div className="campaign__actions">
            <Link className="btn btn--accent" href="/shop/">{site.hero.cta}</Link>
            <Link className="studio-link" href="/custom/">{site.hero.link}</Link>
          </div>
        </div>
        <figure className="campaign__picture">
          <Image src={site.hero.image} alt={site.hero.alt} fill priority sizes="(max-width: 700px) 100vw, 55vw" />
          <figcaption><span>{site.hero.caption[0]}</span><span>{site.hero.caption[1]}</span></figcaption>
        </figure>
      </section>
      <section className="section container" aria-labelledby="edit-title">
        <header className="section-head">
          <div><p className="overline">{site.collection.kicker}</p><h2 className="editorial" id="edit-title">{site.collection.title}</h2></div>
          <Link className="studio-link" href="/shop/">View all {products.length} pieces</Link>
        </header>
        <ul className="grid grid--collection">
          {featured.map((product, i) => (
            <Reveal as="li" key={product.slug} delay={i * 55}><ProductCard product={product} /></Reveal>
          ))}
        </ul>
      </section>
      <section className="studio-invite container" aria-labelledby="studio-title">
        <div className="studio-sample" aria-hidden="true">
          <div className="sample-sheet"><TeeArt hex="#ded8cb" art={"YOUR\nPRINT"} side="back" /></div>
          <span className="material-strip"><i /><i /><i /></span>
        </div>
        <div className="studio-invite__copy">
          <p className="overline">{site.studio.label}</p>
          <h2 className="editorial" id="studio-title">{site.studio.inviteTitle[0]} <em>{site.studio.inviteTitle[1]}</em></h2>
          <p>{site.studio.inviteText}</p>
          <Link className="btn btn--light" href="/custom/">{site.studio.inviteAction}</Link>
        </div>
      </section>
      <section className="section container label-notes">
        <div id="about">
          <p className="overline">{site.manifesto.label}</p>
          <h2 className="editorial">{site.manifesto.title[0]}<br /><em>{site.manifesto.title[1]}</em></h2>
          <p>{site.manifesto.text}</p>
        </div>
        <div id="ordering">
          <p className="overline">{site.ordering.label}</p>
          <h2 className="editorial">{site.ordering.heading}</h2>
          <div className="acc">
            <details><summary>{site.ordering.question}</summary><p>{site.ordering.text}</p></details>
            <details><summary>{site.ordering.shippingQuestion}</summary><p>{site.shipping.note}</p><p>{site.returns}</p></details>
            <details><summary>{site.ordering.fitQuestion}</summary><p>{site.ordering.fitText}</p></details>
            <details><summary>{site.ordering.customQuestion}</summary><p>{site.ordering.customText}</p><Link className="studio-link" href="/custom/">{site.ordering.customLink}</Link></details>
          </div>
        </div>
      </section>
    </>
  );
}
