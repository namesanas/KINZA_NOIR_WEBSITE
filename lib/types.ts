import type { StaticImageData } from "next/image";

export type ProductColor = {
  name: string;
  hex: string;
  /** Optional photos for this colour (front first). Imported from content/images. */
  images?: (StaticImageData | string)[];
};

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
  /** Text drawn on the tee illustration when there are no photos. Use \n for new lines. */
  print: { front?: string; back?: string };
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
