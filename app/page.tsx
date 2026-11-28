import Link from "next/link";
import { categories, products } from "@/content/products";
import { site } from "@/content/site";
import { formatPrice, getProduct, productNo } from "@/lib/catalog";
import { Accent } from "@/components/Accent";
import { Icon } from "@/components/Icon";
import { Monogram } from "@/components/Logo";
import { ProductCard } from "@/components/ProductCard";
import { ProductMedia } from "@/components/ProductMedia";
import { Reveal } from "@/components/Reveal";
import { SpinBadge } from "@/components/SpinBadge";

const waLink = `https://wa.me/${site.whatsappNumber}`;

export default function Home() {
  const hero = getProduct(site.hero.productSlug) ?? products[0];
  const second = getProduct(site.hero.secondSlug) ?? products[1];
  const look = getProduct(site.lookbook.productSlug) ?? products[0];
  const [w1, w2, w3] = site.hero.headline;
  const tileTones = ["tile--noir", "tile--oxblood", "tile--bone"];
  const marquee = [...site.marquee, ...site.marquee];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="kicker kicker--light hero__in" style={{ "--d": "0ms" } as React.CSSProperties}>
              <Accent text={site.hero.kicker} />
            </p>
            <h1 className="display hero__title">
              <span className="hero__word" style={{ "--d": "120ms" } as React.CSSProperties}>
                {w1}
              </span>
              <em className="accent hero__word hero__word--in" style={{ "--d": "260ms" } as React.CSSProperties}>
                {w2}
              </em>
              <span className="hero__word" style={{ "--d": "400ms" } as React.CSSProperties}>
                {w3}
              </span>
            </h1>
            <p className="hero__text hero__in" style={{ "--d": "700ms" } as React.CSSProperties}>
              {site.hero.text}
            </p>
            <div className="hero__ctas hero__in" style={{ "--d": "850ms" } as React.CSSProperties}>
              <Link href="/shop/" className="btn btn--accent">
                {site.hero.cta} <Icon name="arrow-right" />
              </Link>
              <Link href="/#ordering" className="text-link text-link--light">
                {site.hero.link}
              </Link>
            </div>
          </div>

          <div className="collage" aria-label={`${hero.name} and ${second.name}`} role="img">
            <span className="collage__num" aria-hidden="true">
              01
            </span>
            <div className="collage__tee collage__tee--back">
              <ProductMedia product={second} color={second.colors[0]} index={0} sizes="30vw" />
            </div>
            <div className="collage__tee collage__tee--front">
              <ProductMedia product={hero} color={hero.colors[0]} index={1} priority sizes="40vw" />
            </div>
            <SpinBadge text={site.hero.badgeText} size={124} className="collage__badge" />
          </div>
          <Link href={`/product/${hero.slug}/`} className="swing" aria-label={`${hero.name}, ${formatPrice(hero.price)}`}>
            <svg className="swing__thread" viewBox="0 0 60 120" aria-hidden="true">
              <path d="M58 0 C 40 40, 10 60, 30 120" />
            </svg>
            <span className="swing__tag">
              <span className="swing__hole" aria-hidden="true" />
              <span className="swing__no">No. {productNo(hero.slug)}</span>
              <span className="swing__name">{hero.name}</span>
              <span className="swing__price">{formatPrice(hero.price)}</span>
            </span>
          </Link>
        </div>
      </section>

      {/* ── Marquee ──────────────────────────────────────────── */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {marquee.map((m, i) => (
            <span key={i} className={i % 2 ? "marquee__serif" : ""}>
              {m}
              <svg viewBox="0 0 10 30" className="marquee__needle">
                <path d="M5 30 L3 10 L3 4 A2 2 0 0 1 7 4 L7 10 Z" fill="currentColor" />
              </svg>
            </span>
          ))}
        </div>
      </div>

      {/* ── The collection ───────────────────────────────────── */}
      <section className="section container">
        <Reveal className="split-head">
          <div>
            <p className="kicker">
              <Accent text={site.collection.kicker} />
            </p>
            <h2 className="display display--lg">{site.collection.title}</h2>
          </div>
          <div className="split-head__side">
            <p>{site.collection.text}</p>
            <Link href="/shop/" className="text-link">
              See all {products.length} in the shop
            </Link>
          </div>
        </Reveal>
        <ul className="grid grid--3">
          {products.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 3) * 100} className="grid__item">
              <ProductCard product={p} priority={i < 3} />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ── Lookbook spread ──────────────────────────────────── */}
      <section className="look">
        <div className="container look__grid">
          <Reveal className="look__media">
            <div className="look__frame">
              <ProductMedia product={look} color={look.colors[0]} index={1} sizes="50vw" />
            </div>
            {look.colors[1] && (
              <div className="look__inset">
                <ProductMedia product={look} color={look.colors[1]} index={0} sizes="20vw" />
              </div>
            )}
          </Reveal>
          <Reveal className="look__text" delay={150}>
            <span className="look__mark" aria-hidden="true">
              “
            </span>
            <blockquote className="look__quote">
              <Accent text={site.lookbook.quote} />
            </blockquote>
            <p className="look__caption">{site.lookbook.caption}</p>
            <Link href={`/product/${look.slug}/`} className="btn btn--dark">
              Shop the tee · {formatPrice(look.price)}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Pick your fit ────────────────────────────────────── */}
      <section className="section container">
        <Reveal className="center-head">
          <p className="kicker">
            <Accent text={site.fits.kicker} />
          </p>
          <h2 className="display display--lg">{site.fits.title}</h2>
        </Reveal>
        <ul className="tiles">
          {categories.map((c, i) => {
            const items = products.filter((p) => p.category === c.name);
            const first = items[0];
            return (
              <Reveal as="li" key={c.name} delay={i * 110}>
                <Link href={`/shop/?c=${encodeURIComponent(c.name)}`} className={`tile ${tileTones[i % 3]}`}>
                  <div className="tile__art">
                    {first && <ProductMedia product={first} color={first.colors[0]} index={0} sizes="30vw" />}
                  </div>
                  <div className="tile__text">
                    <h3 className="tile__name">{c.name}</h3>
                    <p className="tile__desc">{c.description}</p>
                    <span className="tile__go">
                      {items.length} {items.length === 1 ? "tee" : "tees"} <Icon name="arrow-right" size={16} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* ── Manifesto ────────────────────────────────────────── */}
      <section id="about" className="manifesto">
        <div className="container manifesto__inner">
          <Reveal className="manifesto__mark">
            <Monogram size={44} />
          </Reveal>
          <Reveal delay={80}>
            <p className="kicker kicker--light">
              <Accent text={site.manifesto.kicker} />
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="manifesto__text">
              <Accent text={site.manifesto.text} />
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="manifesto__sign">{site.manifesto.signature}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Ordering is just a chat ──────────────────────────── */}
      <section id="ordering" className="section container chat-sec">
        <Reveal className="chat-sec__copy">
          <p className="kicker">
            <Accent text={site.ordering.kicker} />
          </p>
          <h2 className="display display--md">{site.ordering.title}</h2>
          <p className="chat-sec__text">{site.ordering.text}</p>
          <Link href="/shop/" className="btn btn--accent">
            Fill your bag <Icon name="arrow-right" />
          </Link>
        </Reveal>
        <div className="chat" aria-label="Example WhatsApp order conversation">
          <div className="chat__head">
            <span className="chat__avatar">
              <Monogram size={16} />
            </span>
            <span>
              <strong>KINZA NOIR</strong>
              <small>on WhatsApp</small>
            </span>
          </div>
          <div className="chat__body">
            {site.ordering.chat.map((m, i) => (
              <Reveal key={i} delay={i * 450} className={`bubble bubble--${m.from}`}>
                {m.text}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── The small print (care label) ─────────────────────── */}
      <section className="fine">
        <div className="container fine__grid">
          <Reveal className="fine__copy">
            <p className="kicker kicker--light">
              <Accent text={site.smallPrint.kicker} />
            </p>
            <h2 className="display display--md">{site.smallPrint.title}</h2>
            <p className="fine__text">
              Anything else? <a href={waLink} target="_blank" rel="noopener">Ask us on WhatsApp</a>. We actually reply.
            </p>
          </Reveal>
          <Reveal className="label" delay={150}>
            <div className="label__stitch">
              <p className="label__brand">KINZA NOIR</p>
              <dl className="label__rows">
                {site.smallPrint.rows.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="label__care">
                <CareIcons />
                <p>{site.smallPrint.care}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Community ────────────────────────────────────────── */}
      <section className="section container community">
        <Reveal className="center-head">
          <p className="kicker">
            <Accent text={site.community.kicker} />
          </p>
          <h2 className="display display--md">{site.community.title}</h2>
          <p className="community__text">{site.community.text}</p>
        </Reveal>
        <ul className="polaroids">
          {products.slice(0, 4).map((p, i) => {
            const c = p.colors[i % p.colors.length];
            return (
              <Reveal as="li" key={p.slug} delay={i * 90} className="polaroid">
                <div className="polaroid__img">
                  <ProductMedia product={p} color={c} index={i % 2} sizes="25vw" />
                </div>
                <p className="polaroid__cap">
                  {p.name}, {c.name}
                </p>
              </Reveal>
            );
          })}
        </ul>
        <div className="center-head">
          <a href={site.social.instagram} target="_blank" rel="noopener" className="btn btn--dark">
            <Icon name="instagram" /> Follow {site.community.handle}
          </a>
        </div>
      </section>
    </>
  );
}

/* Little wash-care symbols for the label. */
function CareIcons() {
  return (
    <span className="care-icons" aria-hidden="true">
      <svg viewBox="0 0 32 24">
        <path d="M3 5h26l-3 15H6L3 5Z" />
        <path d="M3 9c3 2 5 2 8 0s5-2 8 0 5 2 8 0" />
        <text x="16" y="18" textAnchor="middle">30</text>
      </svg>
      <svg viewBox="0 0 32 24">
        <path d="M16 3 29 21H3L16 3Z" />
        <path d="M6 4 26 22M26 4 6 22" />
      </svg>
      <svg viewBox="0 0 32 24">
        <path d="M5 18h23c0-6-3-11-10-11H11" />
        <path d="M5 18c0-4 2-7 6-7" />
        <circle cx="16" cy="14" r="1.2" />
      </svg>
    </span>
  );
}
