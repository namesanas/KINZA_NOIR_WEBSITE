"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { useCart } from "./CartProvider";
import { Icon } from "./Icon";
import { Wordmark } from "./Logo";

const nav = [
  { href: "/shop/", label: "Shop" },
  { href: "/#about", label: "Our story" },
  { href: "/#ordering", label: "Ordering" },
];

export function Header() {
  const { count, open, bump } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  return (
    <>
      {site.announcement && <div className="announce">{site.announcement}</div>}
      <header className={`header ${scrolled ? "is-scrolled" : ""} ${menu ? "menu-open" : ""}`}>
        <div className="header__inner container">
          <button
            className="icon-btn header__menu"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="site-nav"
            aria-label={menu ? "Close menu" : "Open menu"}
          >
            <Icon name={menu ? "close" : "menu"} />
          </button>
          <nav id="site-nav" className="header__nav" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={pathname === n.href ? "is-active" : ""}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/" className="header__logo" aria-label="KINZA NOIR home">
            <Wordmark size={17} thread={false} />
          </Link>
          <div className="header__actions">
            {site.social.instagram && (
              <a className="icon-btn hide-sm" href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <Icon name="instagram" />
              </a>
            )}
            <button className="icon-btn bag-btn" onClick={() => open("bag")} aria-label={`Open bag, ${count} items`}>
              <Icon name="bag" />
              {count > 0 && (
                <span className="bag-btn__count" key={bump}>
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
