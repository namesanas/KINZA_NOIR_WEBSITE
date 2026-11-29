import type { StaticImageData } from "next/image";

export type ProductColor = {
  name: string;
  hex: string;
  /** Optional photos for this colour (front first). Imported from content/images. */
  images?: (StaticImageData | string)[];
};

export type PrintArt = string | { logo: true };

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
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
