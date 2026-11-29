import Image from "next/image";
import Link from "next/link";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { TeeArt } from "@/components/TeeArt";
import { Monogram } from "@/components/Logo";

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
          <Image src="/campaign/first-stitch.webp" alt="Campaign illustration of the signature KINZA NOIR back print on a black oversized tee" fill priority sizes="(max-width: 700px) 100vw, 55vw" />
          <figcaption><span>Drop 01 lookbook</span><span>The First Stitch</span></figcaption>
        </figure>
      </section>
      <section className="section container" aria-labelledby="edit-title">
        <header className="section-head">
          <div><p className="overline">{site.collection.kicker}</p><h2 className="editorial" id="edit-title">{site.collection.title}</h2></div>
          <Link className="studio-link" href="/shop/">View all {products.length} tees</Link>
        </header>
        <ul className="grid">
          {featured.map((product, i) => (
            <Reveal as="li" key={product.slug} delay={i * 55}><ProductCard product={product} /></Reveal>
          ))}
        </ul>
      </section>
      <section className="studio-invite container" aria-labelledby="studio-title">
        <div className="studio-sample" aria-hidden="true">
          <div className="sample-sheet"><TeeArt hex="#ded8cb" text={"YOUR\nPRINT"} side="back" /></div>
          <span className="material-strip"><i /><i /><i /></span>
        </div>
        <div className="studio-invite__copy">
          <p className="overline">Custom print studio</p>
          <h2 className="editorial" id="studio-title">Make it <em>yours.</em></h2>
          <p>A line from the group chat. A sketch for your crew. Choose a tee, try your print placement, and build a brief for the studio.</p>
          <Link className="btn btn--light" href="/custom/">Start a custom print</Link>
        </div>
      </section>
      <section className="section container label-notes">
        <div id="about">
          <Monogram size={35} />
          <p className="overline">Our story</p>
          <h2 className="editorial">Four friends.<br /><em>One needle.</em></h2>
          <p>{site.manifesto.text}</p>
        </div>
        <div id="ordering">
          <p className="overline">Customer care</p>
          <h2 className="editorial">Good to know.</h2>
          <div className="acc">
            <details><summary>How do I order?</summary><p>{site.ordering.text}</p></details>
            <details><summary>Shipping &amp; exchanges</summary><p>{site.shipping.note}</p><p>{site.returns}</p></details>
            <details><summary>Finding your size</summary><p>Each tee has a size guide on its product page. Compare the measurements with a tee you own to choose your fit.</p></details>
            <details><summary>How do custom prints work?</summary><p>Choose a base colour and placement, then describe your idea. The studio will confirm artwork, pricing and availability before production.</p><Link className="studio-link" href="/custom/">Open the print studio</Link></details>
          </div>
        </div>
      </section>
    </>
  );
}
