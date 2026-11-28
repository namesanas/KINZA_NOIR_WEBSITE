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
  whatsappNumber: "910000000000", // ← PLACEHOLDER: put your WhatsApp number here

  currency: { code: "INR", locale: "en-IN" },

  /* Thin bar at the very top of every page. Set to "" to hide it. */
  announcement: "Drop 01 is out now  ·  Free shipping on orders over ₹1,499",

  /* ── HOME ──────────────────────────────────────────────────────────────── */
  hero: {
    kicker: "Drop 01 · *the first stitch*",
    // Three lines of the big headline. The middle word is the gold italic one.
    headline: ["Stitched", "in", "culture."],
    text: "Six tees, drawn by us, printed in tiny batches. Wear the inside joke. Once a design is gone, it's gone.",
    cta: "Shop Drop 01",
    link: "How ordering works",
    productSlug: "through-needle-tee", // the big tee in the hero
    secondSlug: "running-stitch-tee", // the tee peeking out behind it
    badgeText: "ORIGINAL DESIGNS · SMALL BATCHES · KINZA NOIR · ",
  },

  marquee: ["Made for the group chat", "Worn for the streets", "Drawn in-house", "Printed in tiny batches"],

  collection: {
    kicker: "*the collection*",
    title: "Drop 01",
    text: "Our first six. A signature, a few loud ones and the basics you'll steal back from your siblings. Heavyweight cotton, roomy cuts, prints that survive the wash.",
  },

  lookbook: {
    productSlug: "through-needle-tee",
    quote: "One needle. Two words. *The tee that started it all.*",
    caption: "Through-Needle Tee in Noir. Puff print on the chest, the full logo across the back.",
  },

  fits: {
    kicker: "*pick your*",
    title: "Fit",
    // Each fit's one-liner is set in content/products.ts → categories.
  },

  manifesto: {
    kicker: "*the label*",
    // *words in stars* turn gold and italic
    text: "We're four friends who couldn't find tees that looked *clean* and still said *something*. So we started drawing our own: internet culture, late-night thoughts, the jokes only your group chat gets. Then we print them in *tiny batches*, because nobody wants to show up in the same tee as everyone else.",
    signature: "Four friends, one needle.",
  },

  ordering: {
    kicker: "*how it works*",
    title: "Ordering is just a chat.",
    text: "No accounts, no passwords, no card details. Fill your bag, tap send, and your order lands on our WhatsApp. A real person replies to sort payment and shipping.",
    // The pretend chat on the home page. "me" = customer, "us" = KINZA NOIR.
    chat: [
      { from: "me", text: "Hi! I'd like the Through-Needle Tee, Noir, size L" },
      { from: "us", text: "Great pick. That's ₹1,199 with free shipping over ₹1,499. UPI or cash on delivery?" },
      { from: "me", text: "UPI please" },
      { from: "us", text: "Done. It ships within 2–4 days. We'll send tracking here." },
    ],
  },

  /* The care-label style "small print" block (your FAQ). */
  smallPrint: {
    kicker: "*the small print*",
    title: "Read the label.",
    rows: [
      // ← PLACEHOLDER: check each one matches how you actually work.
      { label: "Paying", text: "UPI or cash on delivery. We share UPI details on WhatsApp once your order's confirmed." },
      { label: "Shipping", text: "Dispatched in 2–4 working days, anywhere in India. Free over ₹1,499." },
      { label: "Fit", text: "Cut oversized. Take your usual size for the slouch, size down for a closer fit." },
      { label: "Swaps", text: "Wrong size? Swap it within 7 days, unworn and tags on. Just message us." },
      { label: "Restocks", text: "Rarely. Tiny batches mean most designs don't come back." },
    ],
    care: "Wash cold, inside out · Do not bleach · Iron low, never on the print",
  },

  community: {
    kicker: "*wear it, post it*",
    title: "Tag us. Get reposted.",
    text: "Show us how you style yours. Our favourite fits end up on our page, and new drops land there first.",
    handle: "@kinzanoir", // ← PLACEHOLDER
  },

  /* ── SHOP PAGE ─────────────────────────────────────────────────────────── */
  shop: {
    kicker: "*the full drop*",
    title: "Shop Drop 01",
    text: "Six tees. Tiny batches. Restocks? Probably not.",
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
    instagram: "https://instagram.com/", // ← PLACEHOLDER: your Instagram profile link
    email: "", // optional, e.g. "hello@kinzanoir.com"
  },
} as const;

export type Site = typeof site;
