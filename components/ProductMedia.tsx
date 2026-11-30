import Image from "next/image";
import type { Product, ProductColor } from "@/lib/types";
import { GarmentPrint } from "./GarmentPrint";
import { TeeArt } from "./TeeArt";

/** Shows photo #index of a colour, or the tee illustration if there are no photos. */
export function ProductMedia({
  product,
  color,
  index = 0,
  sizes = "(max-width: 700px) 50vw, 25vw",
  priority = false,
  printText,
}: {
  product: Product;
  color: ProductColor;
  index?: number;
  sizes?: string;
  priority?: boolean;
  printText?: string;
}) {
  const photo = color.images?.[index];
  if (photo) {
    return (
      <>
        <Image
          src={photo}
          alt={`${product.name} in ${color.name}${index ? ", view " + (index + 1) : ""}`}
          fill
          sizes={sizes}
          priority={priority}
          className="media__img"
        />
        {index === 0 && product.customPrint && <GarmentPrint config={product.customPrint} text={printText ?? product.customPrint.text} />}
      </>
    );
  }
  const side = index === 0 ? "front" : "back";
  return <TeeArt hex={color.hex} art={product.print[side]} side={side} />;
}

export function mediaCount(color: ProductColor) {
  return color.images?.length ? color.images.length : 2;
}
