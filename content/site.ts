/* Storefront settings. Product listings live in products.ts.
   See README.md in this folder for editing and publishing instructions. */
import heroImage from "./images/night-moth.webp";

export const site = {
  name: "KINZA NOIR",
  tagline: "Stitched in culture. Printed in tiny batches.",
  description:
    "Original graphic tees, hoodies and layers from KINZA NOIR. Pick a studio print or add your own words.",

  // Use the country code and digits only. All WhatsApp links read this value.
  whatsappNumber: "917052119528",
  marketing: { name: "Rehan", role: "Head of Marketing", email: "rehan@kinzanoir.live" },
  navigation: [
    { href: "/shop/", label: "Shop" },
    { href: "/custom/", label: "Custom prints" },
    { href: "/#about", label: "Our story" },
  ],
  footer: {
    heading: "Get in touch.",
    orderLabel: "Orders & custom prints",
    orderLink: "Chat on WhatsApp",
    marketingLabel: "Marketing & collaborations",
    helpLabel: "Order help",
  },
  drop: "Drop 01",

  currency: { code: "INR", locale: "en-IN" },

  /* Thin bar at the very top of every page. Set to "" to hide it. */
  announcement: "Free shipping on orders of ₹1,499 or more",

  /* ── HOME ──────────────────────────────────────────────────────────────── */
  hero: {
    kicker: "Drop 01 / The First Stitch",
    headline: ["Culture,", "in print."],
    image: heroImage,
    alt: "Bone-ink moth and an oxblood moon screen-printed on a black oversized tee",
    caption: ["Studio lookbook", "Night Moth"],
    text: "Tees and layers for inside jokes, late nights and the things everyone’s talking about. Original artwork, printed in small batches.",
    cta: "Shop the collection",
    link: "Make a custom print",
  },

  collection: {
    kicker: "The collection",
    title: "The print collection.",
  },

  manifesto: {
    label: "Our story",
    title: ["Four friends.", "One needle."],
    text: "We started KINZA NOIR to put the things we share into print. A joke between friends, a midnight thought, a detail you only notice up close. We draw each design in-house and print it in small batches.",
  },

  studio: {
    label: "Custom print studio",
    inviteTitle: ["Make it", "yours."],
    inviteText: "A line from the group chat. A sketch for your crew. Personalise a studio design or send us an idea for your own tee.",
    inviteAction: "Start a custom print",
    pageTitle: ["The print", "studio."],
    intro: "Add your words to a collection design, or start a custom tee brief below. We’ll confirm the artwork and quote on WhatsApp.",
    colours: [
      { name: "Noir", hex: "#141414" },
      { name: "Bone", hex: "#E9E3D6" },
      { name: "Stone", hex: "#9C978D" },
    ],
    placements: [
      { side: "front", label: "Front chest" },
      { side: "back", label: "Back" },
    ],
    defaultSide: "back",
    enquiryGreeting: "Hi KINZA NOIR! I’d like a quote for a custom tee.",
  },

  ordering: {
    label: "Customer care",
    heading: "Good to know.",
    question: "How do I order?",
    shippingQuestion: "Shipping & exchanges",
    fitQuestion: "Finding your size",
    fitText: "For a studio mockup, select your preferred size and ask us for measurements in the quote. Drop 01 tees have a size guide on their product pages.",
    customQuestion: "How do custom prints work?",
    customText: "Choose a base colour and placement, then describe your idea. The studio will confirm artwork, pricing and availability before production.",
    customLink: "Open the print studio",
    greeting: "Hi KINZA NOIR! I'd like to place an order.",
    text: "Pick a piece and size, then add it to your bag. For a personalised print, request a quote for the whole bag. For priced pieces, continue to checkout. We’ll confirm the details on WhatsApp.",
  },

  shop: {
    kicker: "Drop 01 / The First Stitch",
    title: "The collection.",
    text: "Explore the studio mockups. Keep the artwork, change the words, or shop the original Drop 01 tees.",
  },

  /* ── PRODUCT PAGE ──────────────────────────────────────────────────────── */
  productNote: "Ships in 2–4 days · Free size swaps within 7 days · Real humans on WhatsApp",

  /* ── ORDERS ────────────────────────────────────────────────────────────── */
  shipping: {
    flatFee: 79, // ← PLACEHOLDER (₹)
    freeAbove: 1499, // ← PLACEHOLDER (₹). Set to 0 to always charge the flat fee.
    note: "Dispatched in 2–4 working days after we confirm your order on WhatsApp. Delivery anywhere in India.", // ← PLACEHOLDER
  },

  /* KINZA HQ connection. When on, every checkout is also saved to HQ's
     "Website orders" inbox (with the same order number as the WhatsApp
     message). If HQ can't be reached, ordering still works on WhatsApp. */
  hq: {
    sendOrdersToHq: true,
    // Cloudflare Turnstile *site* key (public). Leave "" until you create one:
    // Cloudflare → Turnstile → Add widget → kinzanoir.live.
    turnstileSiteKey: "0x4AAAAAAGZXacGZln98JiSx",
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
    instagram: "https://www.instagram.com/kinzanoir.live/",
    instagramHandle: "@kinzanoir.live",
  },
} as const;

export type Site = typeof site;
