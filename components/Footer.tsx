import Link from "next/link";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/order";
import { Icon } from "./Icon";

export function Footer() {
  const { footer, marketing } = site;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__contacts">
          <h2>{footer.heading}</h2>
          <div className="footer__contact">
            <h3>{footer.orderLabel}</h3>
            <a href={whatsappUrl()} target="_blank" rel="noopener">
              <Icon name="whatsapp" size={19} />{footer.orderLink}
            </a>
            {site.social.instagram && (
              <div>
                <a href={site.social.instagram} target="_blank" rel="noopener">
                  <Icon name="instagram" size={19} />{site.social.instagramHandle}
                </a>
              </div>
            )}
          </div>
          <div className="footer__contact">
            <h3>{footer.marketingLabel}</h3>
            <a href={`mailto:${marketing.email}`}>{marketing.email}</a>
            <p>{marketing.name} · {marketing.role}</p>
          </div>
        </div>
        <div className="footer__base">
          <small>© {new Date().getFullYear()} {site.name}</small>
          <nav aria-label="Footer">
            {site.navigation.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            <Link href="/#ordering">{footer.helpLabel}</Link>
            {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noopener">Instagram</a>}
          </nav>
        </div>
      </div>
    </footer>
  );
}
