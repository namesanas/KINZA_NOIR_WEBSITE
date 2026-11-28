import Link from "next/link";
import { site } from "@/content/site";
import { Icon } from "./Icon";
import { Monogram, Wordmark } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Monogram size={34} />
          <p className="footer__tag">{site.tagline}</p>
          <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener" className="btn btn--accent btn--sm">
            <Icon name="whatsapp" size={18} /> Message us
          </a>
        </div>
        <nav className="footer__col" aria-label="Shop">
          <h3>Shop</h3>
          <Link href="/shop/">All products</Link>
          <Link href="/#ordering">Ordering</Link>
          <Link href="/#about">Our story</Link>
        </nav>
        <div className="footer__col">
          <h3>Help</h3>
          <p>{site.shipping.note}</p>
          <p>{site.returns}</p>
        </div>
        <div className="footer__col">
          <h3>Follow</h3>
          {site.social.instagram && (
            <a href={site.social.instagram} target="_blank" rel="noopener" className="footer__link">
              <Icon name="instagram" size={18} /> Instagram
            </a>
          )}
          <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener" className="footer__link">
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
          {site.social.email && <a href={`mailto:${site.social.email}`}>{site.social.email}</a>}
        </div>
      </div>
      <div className="container footer__giant" aria-hidden="true">
        <Wordmark size="clamp(64px, 15vw, 220px)" />
      </div>
      <div className="container footer__base">
        <span>
          © {year} {site.name}
        </span>
        <span>Original designs · Small batches</span>
      </div>
    </footer>
  );
}
