// The first image is the blank front. Print positions use the 800 × 1000 photo canvas.
import sweatshirt from "./images/collection/sweatshirt.webp";
import classic from "./images/collection/classic-tee.webp";
import hoodie from "./images/collection/hoodie.webp";
import varsity from "./images/collection/varsity.webp";
import polo from "./images/collection/polo.webp";
import oversized from "./images/collection/oversized.webp";
import type { Product } from "@/lib/types";

export const printCollection: Product[] = [
  {
    slug: "last-metro-hoodie", name: "Last Metro Hoodie", category: "Hoodies",
    price: null, featured: true, sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Oxblood", hex: "#642a36", images: [hoodie] }],
    description: "For the ride home after the last encore. A metro carriage and two lines of bone-ink type sit above the pouch pocket.",
    details: ["Pullover hoodie with pouch pocket", "Centre-front metro illustration and lettering"],
    print: {}, customPrint: { text: "LAST METRO CLUB", motif: "metro", ink: "#f6e3c4", x: 400, y: 515, width: 200 },
  },
  {
    slug: "phool-proof-tee", name: "Phool Proof T-Shirt", category: "T-shirts",
    price: null, featured: true, sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Bone", hex: "#e7dfcc", images: [classic] }],
    description: "A marigold with a crooked stem and a Delhi sense of humour. Oxblood ink on a classic bone crewneck.",
    details: ["Classic short-sleeve crewneck", "Front marigold illustration and lettering"],
    print: {}, customPrint: { text: "PHOOL PROOF", motif: "flower", ink: "#702b3a", x: 400, y: 425, width: 230 },
  },
  {
    slug: "late-start-varsity", name: "Late Start Varsity Jacket", category: "Varsity",
    price: null, featured: true, sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Forest / Oat", hex: "#33473a", images: [varsity] }],
    description: "An athletic club for the fashionably late. A small racing pennant sits on the left chest, clear of the snap placket.",
    details: ["Contrast sleeves and snap front", "Left-chest pennant design"],
    print: {}, customPrint: { text: "LATE START ATHLETICS", motif: "pennant", ink: "#f1dec1", x: 488, y: 390, width: 118 },
  },
  {
    slug: "in-orbit-sweatshirt", name: "In Orbit Sweatshirt", category: "Sweatshirts",
    price: null, featured: true, sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Charcoal", hex: "#494848", images: [sweatshirt] }],
    description: "The out-of-office reply we wish we could send. A ringed planet floats above warm ivory type on a charcoal crewneck.",
    details: ["Long-sleeve crewneck with ribbed trim", "Centre-front orbital print"],
    print: {}, customPrint: { text: "OUT OF OFFICE IN ORBIT", motif: "orbit", ink: "#f3e0bc", x: 400, y: 410, width: 236 },
  },
  {
    slug: "sunday-rally-polo", name: "Sunday Rally Polo", category: "Polos",
    price: null, featured: true, sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Midnight", hex: "#242c3c", images: [polo] }],
    description: "A little courtside print for slow Sundays. A tennis ball in flight sits beside the collar on a midnight polo.",
    details: ["Short sleeves, turn-down collar and button placket", "Left-chest tennis print"],
    print: {}, customPrint: { text: "SUNDAY RALLY", motif: "rally", ink: "#efdda8", x: 485, y: 385, width: 105 },
  },
  {
    slug: "night-signal-oversized-tee", name: "Night Signal Oversized Tee", category: "Oversized",
    price: null, featured: true, sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Washed Noir", hex: "#363533", images: [oversized] }],
    description: "A nocturnal companion to the Night Moth lookbook. A fine-lined moth spreads its wings above the print on a roomy, dropped-shoulder tee.",
    details: ["Boxy oversized silhouette", "Wide centre-front moth print"],
    print: {}, customPrint: { text: "NIGHT SIGNAL", motif: "moth", ink: "#dfcaa8", x: 400, y: 432, width: 245 },
  },
];
