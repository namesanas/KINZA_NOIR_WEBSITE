"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useCart } from "./CartProvider";
import { Icon } from "./Icon";
import { Monogram } from "./Logo";

const nav = [
  { href: "/shop/", label: "Shop" },
  { href: "/custom/", label: "Custom prints" },
  { href: "/#about", label: "Our story" },
];

export function Header() {
  const { count, open } = useCart();
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!menu) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenu(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <>
      {site.announcement && <div className="announce">{site.announcement}</div>}
      <header className={`masthead ${menu ? "menu-open" : ""}`}>
        <div className="masthead__inner container">
          <Link href="/" className="brand-lockup" aria-label="KINZA NOIR home" onClick={() => setMenu(false)}>
            <Monogram size={24} /><span>KINZA NOIR</span>
          </Link>
          <nav id="site-nav" className="masthead__nav" aria-label="Main">
            {nav.map(n => <Link key={n.href} href={n.href} onClick={() => setMenu(false)} aria-current={pathname.replace(/\/$/, "") === n.href.replace(/\/$/, "") ? "page" : undefined}>{n.label}</Link>)}
          </nav>
          <div className="masthead__actions">
            <button className="bag-link" aria-label={`Open bag, ${count} items`} onClick={() => { setMenu(false); open("bag"); }}>
              <Icon name="bag" size={19} /><span>Bag</span><span className="bag-count">{count}</span>
            </button>
            <button ref={toggle} className="mobile-menu icon-btn" aria-controls="site-nav" aria-expanded={menu} aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)}>
              <Icon name={menu ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
