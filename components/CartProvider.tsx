"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/lib/catalog";
import type { CartLine } from "@/lib/types";

type View = "bag" | "checkout" | "sent";

type CartCtx = {
  lines: CartLine[];
  count: number;
  isOpen: boolean;
  view: View;
  bump: number;
  add: (line: CartLine) => void;
  setQty: (index: number, qty: number) => void;
  remove: (index: number) => void;
  clear: () => void;
  open: (view?: View) => void;
  close: () => void;
  setView: (v: View) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "kinza-noir-bag-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [view, setView] = useState<View>("bag");
  const [bump, setBump] = useState(0);

  // Restore the bag from this browser (drops products that no longer exist).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartLine[];
      setLines(saved.filter((l) => getProduct(l.slug)));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, loaded]);

  const add = useCallback((line: CartLine) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === line.slug && l.color === line.color && l.size === line.size && l.printText === line.printText);
      if (i === -1) return [...prev, line];
      const next = [...prev];
      next[i] = { ...next[i], qty: Math.min(next[i].qty + line.qty, 10) };
      return next;
    });
    setBump((b) => b + 1);
  }, []);

  const setQty = useCallback((index: number, qty: number) => {
    setLines((prev) => prev.map((l, i) => (i === index ? { ...l, qty: Math.max(1, Math.min(qty, 10)) } : l)));
  }, []);

  const remove = useCallback((index: number) => setLines((prev) => prev.filter((_, i) => i !== index)), []);
  const clear = useCallback(() => setLines([]), []);
  const open = useCallback((v: View = "bag") => {
    setView(v);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      isOpen,
      view,
      bump,
      add,
      setQty,
      remove,
      clear,
      open,
      close,
      setView,
    }),
    [lines, isOpen, view, bump, add, setQty, remove, clear, open, close],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
