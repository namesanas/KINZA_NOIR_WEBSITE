/* ──────────────────────────────────────────────────────────────────────────
   KINZA NOIR · PRODUCTS
   One block per product. To add a product, copy a block, change the values.
   To remove one, delete its block. Order here = order on the website.

   PHOTOS (optional)
   1. Put your photos in  content/images/
   2. Import them at the top of this file, e.g.
        import needleBlackFront from "./images/needle-black-front.jpg";
   3. Add them to the colour they belong to:
        images: [needleBlackFront, needleBlackBack]
   With no photos, the site draws a clean tee illustration in that colour,
   so the shop always looks finished.
   ────────────────────────────────────────────────────────────────────────── */

import { printCollection } from "./print-collection";
import type { Product } from "@/lib/types";

/* Categories: the name must match `category` on each product. */
export const categories = [
  { name: "Hoodies", description: "Pullover hoodies with a custom front print." },
  { name: "T-shirts", description: "Classic crewneck tees." },
  { name: "Varsity", description: "Contrast-sleeve varsity jackets." },
  { name: "Sweatshirts", description: "Long-sleeve crewneck sweatshirts." },
  { name: "Polos", description: "Collared tees with small chest prints." },
  { name: "Oversized", description: "Room to breathe. Dropped shoulders, boxy all the way down." },
  { name: "Graphic", description: "Say it without saying it. Loud prints, inside jokes." },
  { name: "Essentials", description: "The quiet ones. You'll wear them more than anything else." },
];

export const products: Product[] = [
  ...printCollection,
  {
    slug: "through-needle-tee",
    name: "Through-Needle Tee",
    category: "Oversized",
    price: 1199, // ← PLACEHOLDER
    compareAtPrice: 1499, // optional "was" price; delete the line to hide it
    badge: "Signature",
    description:
      "Our signature piece. The KINZA NOIR wordmark with a single needle stitching both words together, on a heavyweight oversized tee.",
    details: ["240 GSM cotton", "Oversized, dropped shoulder", "Puff print on chest, large print on back"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: [],
    colors: [
      { name: "Noir", hex: "#141414" },
      { name: "Bone", hex: "#E9E3D6" },
    ],
    print: { front: { logo: true }, back: { logo: true } },
  },
  {
    slug: "running-stitch-tee",
    name: "Running Stitch Tee",
    category: "Graphic",
    price: 999, // ← PLACEHOLDER
    description: "NOIR drawn in a dashed running stitch, as if it's still being sewn. Subtle up close, bold from across the room.",
    details: ["220 GSM cotton", "Relaxed oversized fit", "Screen print"],
    sizes: ["S", "M", "L", "XL"],
    soldOutSizes: ["S"],
    colors: [
      { name: "Bone", hex: "#E9E3D6" },
      { name: "Stone", hex: "#9C978D" },
    ],
    print: { front: "NOIR", back: "STILL\nBEING\nSEWN" },
  },
  {
    slug: "monogram-heavyweight-tee",
    name: "Monogram Heavyweight Tee",
    category: "Essentials",
    price: 899, // ← PLACEHOLDER
    description: "The signature needle mark, stitched small on the chest. The tee you'll reach for every day.",
    details: ["240 GSM cotton", "Boxy fit", "Embroidered chest monogram"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: [],
    colors: [
      { name: "Noir", hex: "#141414" },
      { name: "Olive", hex: "#4B4A3A" },
      { name: "Bone", hex: "#E9E3D6" },
    ],
    print: { front: { logo: true } },
  },
  {
    slug: "late-night-loading-tee",
    name: "Late Night Loading Tee",
    category: "Graphic",
    price: 1099, // ← PLACEHOLDER
    badge: "New",
    description: "For everyone whose brain only boots up after midnight. A loading bar on the back that never quite finishes.",
    details: ["220 GSM cotton", "Oversized fit", "Front and back print"],
    sizes: ["M", "L", "XL"],
    soldOutSizes: [],
    colors: [{ name: "Noir", hex: "#141414" }],
    print: { front: "LOADING…", back: "LATE\nNIGHT\n87%" },
  },
  {
    slug: "thread-count-tee",
    name: "Thread Count Tee",
    category: "Oversized",
    price: 1149, // ← PLACEHOLDER
    description: "A tribute to the craft: a needle and a single gold thread across the back.",
    details: ["240 GSM cotton", "Oversized, dropped shoulder", "Gold-tone print"],
    sizes: ["S", "M", "L", "XL"],
    soldOutSizes: [],
    colors: [
      { name: "Noir", hex: "#141414" },
      { name: "Clay", hex: "#8C5A43" },
    ],
    print: { front: { logo: true }, back: "THREAD\nCOUNT" },
  },
  {
    slug: "noir-essential-tee",
    name: "Noir Essential Tee",
    category: "Essentials",
    price: 749, // ← PLACEHOLDER
    description: "No graphic, just the cut. A clean heavyweight blank with a woven KINZA NOIR label at the hem.",
    details: ["240 GSM cotton", "Boxy fit", "Woven hem label"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: [],
    soldOut: false,
    colors: [
      { name: "Noir", hex: "#141414" },
      { name: "Bone", hex: "#E9E3D6" },
      { name: "Stone", hex: "#9C978D" },
    ],
    print: {},
  },
];
