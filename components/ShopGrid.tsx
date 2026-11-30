"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, products } from "@/content/products";
import { ProductCard } from "./ProductCard";

type Sort = "featured" | "low" | "high";

export function ShopGrid() {
  const [cat, setCat] = useState<string>("All");
  const [sort, setSort] = useState<Sort>("featured");

  // Category links from the home page arrive as /shop/?c=Graphic
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("c");
    if (c && categories.some((x) => x.name === c)) setCat(c);
  }, []);

  const pick = (c: string) => {
    setCat(c);
    const url = c === "All" ? "/shop/" : `/shop/?c=${encodeURIComponent(c)}`;
    window.history.replaceState(null, "", url);
  };

  const list = useMemo(() => {
    const filtered = cat === "All" ? products : products.filter((p) => p.category === cat);
    if (sort !== "featured") {
      return [...filtered].sort((a, b) => {
        if (a.price === null || b.price === null) return Number(a.price === null) - Number(b.price === null);
        return sort === "low" ? a.price - b.price : b.price - a.price;
      });
    }
    return filtered;
  }, [cat, sort]);

  const current = categories.find((c) => c.name === cat);
  const chips = [{ name: "All", count: products.length }, ...categories.map((c) => ({ name: c.name, count: products.filter((p) => p.category === c.name).length }))];

  return (
    <>
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filter by category">
          {chips.map((c) => (
            <button key={c.name} className={`chip ${cat === c.name ? "is-on" : ""}`} aria-pressed={cat === c.name} onClick={() => pick(c.name)}>
              {c.name} <span className="chip__n">{c.count}</span>
            </button>
          ))}
        </div>
        <label className="sort">
          <span className="sr-only">Sort products</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>
      <p className="muted small count-line" aria-live="polite">
        {current ? `${current.description} · ` : ""}
        {list.length} {list.length === 1 ? "piece" : "pieces"}
      </p>
      <ul className="grid" key={cat + sort}>
        {list.map((p, i) => (
          <li key={p.slug} className="grid__item" style={{ "--i": i } as React.CSSProperties}>
            <ProductCard product={p} priority={i < 4} />
          </li>
        ))}
      </ul>
    </>
  );
}
