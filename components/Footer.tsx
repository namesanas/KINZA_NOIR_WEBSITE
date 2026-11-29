import Link from "next/link";
import { site } from "@/content/site";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="footer"><div className="footer__inner container">
      <Link href="/" aria-label="KINZA NOIR home"><Wordmark size={22} /></Link>
      <nav aria-label="Footer">
        <Link href="/shop/">Shop</Link><Link href="/custom/">Custom prints</Link><Link href="/#ordering">Order help</Link>
        <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener">WhatsApp orders</a>
        {site.backupWhatsappNumber && <a href={`https://wa.me/${site.backupWhatsappNumber}`} target="_blank" rel="noopener">Backup WhatsApp</a>}
        {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a>}
        {site.social.email && <a href={`mailto:${site.social.email}`}>Email</a>}
      </nav>
      <small>© {new Date().getFullYear()} KINZA NOIR</small>
    </div></footer>
  );
}
