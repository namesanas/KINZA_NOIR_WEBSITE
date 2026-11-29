/* ──────────────────────────────────────────────────────────────────────────
   KINZA NOIR · SITE SETTINGS
   Everything about the website that isn't a product lives in this file:
   WhatsApp number, prices for shipping, all the words on every page…
   Change a value, save, and the site updates (npm run dev shows it live).
   Lines marked  ← PLACEHOLDER  are samples to replace with your real info.
   Words wrapped in *stars* show up in the gold italic accent font.
   ────────────────────────────────────────────────────────────────────────── */

export const site = {
  name: "KINZA NOIR",
  tagline: "Stitched in culture. Printed in tiny batches.",
  description:
    "KINZA NOIR makes oversized streetwear tees with original artwork, drawn in-house and printed in tiny batches.",

  /* Orders are sent here. Country code + number, digits only, no "+" or spaces.
     Example for an Indian number 98765 43210 → "919876543210". */
  whatsappNumber: "917055164728",
  backupWhatsappNumber: "917052115428",

  currency: { code: "INR", locale: "en-IN" },

  /* Thin bar at the very top of every page. Set to "" to hide it. */
  announcement: "Free shipping on orders of ₹1,499 or more",

  /* ── HOME ──────────────────────────────────────────────────────────────── */
  hero: {
    kicker: "Drop 01 / The First Stitch",
    headline: ["Culture,", "in print."],
    text: "Oversized tees for inside jokes, late nights and the things everyone’s talking about. Original artwork, printed in small batches.",
    cta: "Shop the collection",
    link: "Make a custom tee",
  },

  collection: {
    kicker: "The collection",
    title: "The first drop.",
  },

  manifesto: {
    text: "We started KINZA NOIR to put the things we share into print. A joke between friends, a midnight thought, a detail you only notice up close. We draw each design in-house and print it in small batches.",
  },

  ordering: {
    text: "Choose your tee, colour and size, then add it to your bag. At checkout, send your order details to us on WhatsApp. We’ll confirm payment and delivery in the chat.",
  },

  shop: {
    kicker: "Drop 01 / The First Stitch",
    title: "The collection.",
    text: "Browse original graphics, oversized cuts and everyday essentials.",
  },

  /* ── PRODUCT PAGE ──────────────────────────────────────────────────────── */
  productNote: "Ships in 2–4 days · Free size swaps within 7 days · Real humans on WhatsApp",

  /* ── ORDERS ────────────────────────────────────────────────────────────── */
  shipping: {
    flatFee: 79, // ← PLACEHOLDER (₹)
    freeAbove: 1499, // ← PLACEHOLDER (₹). Set to 0 to always charge the flat fee.
    note: "Dispatched in 2–4 working days after we confirm your order on WhatsApp. Delivery anywhere in India.", // ← PLACEHOLDER
  },

  /* Shown as choices at checkout and written into the WhatsApp message. */
  payments: ["UPI (we'll send details on WhatsApp)", "Cash on delivery"], // ← PLACEHOLDER

  returns: "Wrong size? Swap it within 7 days of delivery, unworn with tags on. Message us on WhatsApp to start.", // ← PLACEHOLDER

  sizeGuide: {
    unit: "inches",
    note: "Cut oversized: take your usual size for the slouch, or size down for a closer fit.", // ← PLACEHOLDER
    columns: ["Size", "Chest", "Length", "Shoulder"],
    // ← PLACEHOLDER measurements. Replace with your supplier's real chart.
    rows: [
      ["S", "42", "28", "21"],
      ["M", "44", "29", "22"],
      ["L", "46", "30", "23"],
      ["XL", "48", "31", "24"],
      ["XXL", "50", "32", "25"],
    ],
  },

  social: {
    instagram: "", // ← PLACEHOLDER: your Instagram profile link
    email: "", // optional, e.g. "hello@kinzanoir.com"
  },
} as const;

export type Site = typeof site;
