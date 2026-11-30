/* ─────────────────────────────────────────────────────────────────────────────
   PRINT STUDIO SETTINGS: garments, colours, print areas, prices and DTF rules.
   Everything the "Design your own" studio on /custom uses is in this file.

   Prices are DEMO prices (₹) marked "← DEMO". Change them to your real ones.

   Photos: public/studio/<garment id>-<colour id>-<front|back>.webp (800 × 1000).
   To add a colour, add it to the garment's `colours` and put its two photos there.

   Print areas are rectangles on the 800 × 1000 photo (x, y = top-left corner),
   with the REAL print size in centimetres (used for the DTF print file and the
   image-quality check).
   ──────────────────────────────────────────────────────────────────────────── */

export type StudioSide = "front" | "back";

export type PrintArea = {
  id: string;
  side: StudioSide;
  label: string;
  /** rectangle on the 800 × 1000 photo */
  x: number;
  y: number;
  w: number;
  h: number;
  /** real printed size in cm */
  cmW: number;
  cmH: number;
  /** extra price (₹) when this area has a design */
  price: number;
};

export type StudioColour = { id: string; name: string; hex: string };

export type StudioGarment = {
  id: string;
  name: string;
  blurb: string;
  /** base price (₹) for a blank piece */
  price: number;
  sizes: string[];
  colours: StudioColour[];
  areas: PrintArea[];
};

const BIG = 350; // ← DEMO: a large front or back print (₹)
const SMALL = 150; // ← DEMO: a chest, sleeve or neck print (₹)

const palette = {
  noir: { id: "noir", name: "Noir", hex: "#1c1b1a" },
  bone: { id: "bone", name: "Bone", hex: "#e7dfcc" },
  oxblood: { id: "oxblood", name: "Oxblood", hex: "#5e1f2b" },
  forest: { id: "forest", name: "Forest", hex: "#2f4436" },
  navy: { id: "navy", name: "Navy", hex: "#232b3d" },
  charcoal: { id: "charcoal", name: "Charcoal", hex: "#4a4949" },
  sand: { id: "sand", name: "Sand", hex: "#c9b79a" },
};

const sleeves = (y: number, w: number, h: number, cmW: number, cmH: number, left: number, right: number): PrintArea[] => [
  { id: "lsleeve", side: "front", label: "Left sleeve", x: left, y, w, h, cmW, cmH, price: SMALL },
  { id: "rsleeve", side: "front", label: "Right sleeve", x: right, y, w, h, cmW, cmH, price: SMALL },
];

export const studio = {
  method: "DTF",

  garments: [
    {
      id: "classic-tee",
      name: "Classic tee",
      blurb: "Regular fit, soft cotton jersey.",
      price: 699, // ← DEMO
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colours: [palette.bone, palette.noir, palette.oxblood, palette.forest, palette.navy, palette.charcoal, palette.sand],
      areas: [
        { id: "front", side: "front", label: "Front", x: 290, y: 280, w: 220, h: 270, cmW: 28, cmH: 35, price: BIG },
        { id: "lchest", side: "front", label: "Left chest", x: 452, y: 272, w: 62, h: 62, cmW: 9, cmH: 9, price: SMALL },
        ...sleeves(312, 48, 48, 7, 7, 642, 110),
        { id: "back", side: "back", label: "Back", x: 280, y: 250, w: 240, h: 310, cmW: 30, cmH: 40, price: BIG },
        { id: "neck", side: "back", label: "Below collar", x: 364, y: 196, w: 72, h: 32, cmW: 9, cmH: 4, price: SMALL },
      ],
    },
    {
      id: "oversized",
      name: "Oversized tee",
      blurb: "Boxy, dropped shoulders, washed finish.",
      price: 899, // ← DEMO
      sizes: ["S", "M", "L", "XL", "XXL"],
      colours: [{ id: "washed-noir", name: "Washed Noir", hex: "#363533" }, palette.bone, palette.oxblood, palette.forest, palette.navy, palette.sand],
      areas: [
        { id: "front", side: "front", label: "Front", x: 270, y: 255, w: 260, h: 320, cmW: 30, cmH: 38, price: BIG },
        { id: "lchest", side: "front", label: "Left chest", x: 455, y: 250, w: 64, h: 64, cmW: 9, cmH: 9, price: SMALL },
        ...sleeves(410, 52, 52, 7, 7, 650, 98),
        { id: "back", side: "back", label: "Back", x: 265, y: 240, w: 270, h: 340, cmW: 32, cmH: 40, price: BIG },
        { id: "neck", side: "back", label: "Below collar", x: 364, y: 190, w: 72, h: 32, cmW: 9, cmH: 4, price: SMALL },
      ],
    },
    {
      id: "sweatshirt",
      name: "Sweatshirt",
      blurb: "Brushed fleece crewneck with ribbed trims.",
      price: 1199, // ← DEMO
      sizes: ["S", "M", "L", "XL", "XXL"],
      colours: [palette.charcoal, palette.noir, palette.bone, palette.oxblood, palette.forest, palette.navy, palette.sand],
      areas: [
        { id: "front", side: "front", label: "Front", x: 290, y: 265, w: 220, h: 270, cmW: 28, cmH: 35, price: BIG },
        { id: "lchest", side: "front", label: "Left chest", x: 448, y: 262, w: 62, h: 62, cmW: 9, cmH: 9, price: SMALL },
        ...sleeves(420, 46, 70, 7, 11, 640, 114),
        { id: "back", side: "back", label: "Back", x: 280, y: 250, w: 240, h: 300, cmW: 30, cmH: 38, price: BIG },
        { id: "neck", side: "back", label: "Below collar", x: 364, y: 196, w: 72, h: 32, cmW: 9, cmH: 4, price: SMALL },
      ],
    },
    {
      id: "hoodie",
      name: "Hoodie",
      blurb: "Heavy fleece, pouch pocket, lined hood.",
      price: 1499, // ← DEMO
      sizes: ["S", "M", "L", "XL", "XXL"],
      colours: [{ id: "oxblood", name: "Oxblood", hex: "#642a36" }, palette.noir, palette.bone, palette.forest, palette.navy, palette.charcoal, palette.sand],
      areas: [
        { id: "front", side: "front", label: "Front", x: 296, y: 450, w: 208, h: 150, cmW: 26, cmH: 19, price: BIG },
        { id: "lchest", side: "front", label: "Left chest", x: 450, y: 380, w: 56, h: 56, cmW: 9, cmH: 9, price: SMALL },
        ...sleeves(470, 50, 80, 7, 11, 650, 100),
        { id: "back", side: "back", label: "Back", x: 280, y: 390, w: 240, h: 300, cmW: 30, cmH: 38, price: BIG },
      ],
    },
    {
      id: "polo",
      name: "Polo",
      blurb: "Piqué knit with a two-button placket.",
      price: 999, // ← DEMO
      sizes: ["S", "M", "L", "XL", "XXL"],
      colours: [{ id: "midnight", name: "Midnight", hex: "#242c3c" }, palette.noir, palette.bone, palette.oxblood, palette.forest, palette.charcoal, palette.sand],
      areas: [
        { id: "lchest", side: "front", label: "Left chest", x: 450, y: 290, w: 66, h: 66, cmW: 9, cmH: 9, price: SMALL },
        { id: "rchest", side: "front", label: "Right chest", x: 284, y: 290, w: 66, h: 66, cmW: 9, cmH: 9, price: SMALL },
        ...sleeves(360, 48, 48, 7, 7, 640, 112),
        { id: "back", side: "back", label: "Back", x: 280, y: 260, w: 240, h: 300, cmW: 30, cmH: 38, price: BIG },
      ],
    },
    {
      id: "varsity",
      name: "Varsity jacket",
      blurb: "Wool-blend body, contrast sleeves, striped rib.",
      price: 2999, // ← DEMO
      sizes: ["S", "M", "L", "XL", "XXL"],
      colours: [{ id: "forest-oat", name: "Forest / Oat", hex: "#33473a" }],
      areas: [
        { id: "lchest", side: "front", label: "Left chest", x: 440, y: 300, w: 90, h: 90, cmW: 12, cmH: 12, price: SMALL },
        { id: "rchest", side: "front", label: "Right chest", x: 270, y: 300, w: 90, h: 90, cmW: 12, cmH: 12, price: SMALL },
        ...sleeves(420, 56, 90, 8, 12, 640, 104),
        { id: "back", side: "back", label: "Back", x: 270, y: 290, w: 260, h: 300, cmW: 32, cmH: 36, price: BIG },
      ],
    },
  ] satisfies StudioGarment[],

  /** extra per piece for bigger sizes (₹) */
  sizeExtra: { XXL: 100, "3XL": 150 } as Record<string, number>, // ← DEMO

  /** discount on the whole order when the total number of pieces reaches `from` */
  bulk: [
    { from: 10, percent: 10 }, // ← DEMO
    { from: 25, percent: 15 }, // ← DEMO
    { from: 50, percent: 20 }, // ← DEMO
  ],

  /** DTF print rules shown to customers and used by the quality checks */
  dtf: {
    goodDpi: 220, // sharp: 220 dpi or more at the printed size
    minDpi: 150, // below this the print will look soft or pixelated
    maxFileMb: 15,
    minTextCm: 0.6, // letters smaller than this are hard to read once printed
    notes: [
      "Full-colour prints, including photos and gradients.",
      "Use PNG with a transparent background for the cleanest edges.",
      "Fine lines thinner than 0.5 mm may not hold up in the wash.",
    ],
  },

  /** fonts customers can use for text */
  fonts: [
    { id: "syne", name: "Syne", css: "'Syne Variable', Arial, sans-serif", weight: 700 },
    { id: "serif", name: "Cormorant", css: "'Cormorant Garamond Variable', Georgia, serif", weight: 600 },
    { id: "inter", name: "Inter", css: "'Inter Variable', Arial, sans-serif", weight: 700 },
    { id: "mono", name: "Typewriter", css: "'Courier New', Courier, monospace", weight: 700 },
    { id: "impact", name: "Block", css: "Impact, 'Arial Black', sans-serif", weight: 400 },
  ],

  /** ink colours offered for text and graphics (any colour can be printed with DTF) */
  inks: ["#ffffff", "#f3e3c4", "#c9a25e", "#e04f2f", "#5e1f2b", "#2f4436", "#232b3d", "#111111"],

  copy: {
    title: "Design your own",
    intro: "Pick a piece and a colour, then add your own artwork, words and graphics anywhere we can print. You'll see the price as you go.",
    orderNote: "We print with DTF: full colour, soft feel, made to order in 5–7 working days after we confirm on WhatsApp.", // ← DEMO
  },
};

export type Studio = typeof studio;

export const studioImage = (garment: string, colour: string, side: StudioSide) => `/studio/${garment}-${colour}-${side}.webp`;
