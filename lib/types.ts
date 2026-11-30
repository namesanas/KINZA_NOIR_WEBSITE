import type { StaticImageData } from "next/image";

export type ProductColor = {
  name: string;
  hex: string;
  /** Optional photos for this colour (front first). Imported from content/images. */
  images?: (StaticImageData | string)[];
};

export type PrintArt = string | { logo: true };

export type CustomPrint = {
  text: string;
  motif: "metro" | "flower" | "pennant" | "orbit" | "rally" | "moth";
  ink: string;
  x: number;
  y: number;
  width: number;
};

export type Product = {
  customPrint?: CustomPrint;
  slug: string;
  name: string;
  category: string;
  price: number | null;
  compareAtPrice?: number;
  badge?: string;
  featured?: boolean;
  soldOut?: boolean;
  description: string;
  details: string[];
  sizes: string[];
  soldOutSizes?: string[];
  colors: ProductColor[];
  /** Text or the shared needle artwork drawn when a colour has no photos. */
  print: { front?: PrintArt; back?: PrintArt };
};

export type CartLine = {
  printText?: string;
  slug: string;
  color: string;
  size: string;
  qty: number;
};

export type Customer = {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  payment: string;
  note: string;
};
