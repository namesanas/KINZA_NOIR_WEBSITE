# Edit the storefront

Make day-to-day store changes in this folder.

| What you want to change | Where to edit |
| --- | --- |
| Add a listing, set a price, change colours or sizes, mark stock sold out | [products.ts](products.ts) |
| Change category filters, featured products or their display order | [products.ts](products.ts) |
| Replace product photos or the homepage campaign image | [images/](images/) |
| Change the homepage, lookbook caption, custom studio, navigation, footer, FAQs or announcement | [site.ts](site.ts) |
| Update WhatsApp, the marketing contact, payment methods, shipping fees, exchange policy or size chart | [site.ts](site.ts) |
| Change the storefront colour palette, font families or animation timing | [theme.css](theme.css) |
| Update the master needle logo | [brand/through-needle.svg](brand/through-needle.svg) |

## Add a listing

Copy one object inside the `products` array in `products.ts`, or paste the example below. Give it a unique lowercase slug and your real product details. Keep the slug of a published product stable so its links and saved bags continue to work.

```ts
{
  slug: "your-print-tee",
  name: "Your Print Tee",
  category: "Graphic",
  price: 999,
  featured: true,
  description: "Describe the actual print and fit.",
  details: ["Add the fabric and print details"],
  sizes: ["S", "M", "L", "XL"],
  soldOutSizes: [],
  colors: [{ name: "Noir", hex: "#141414" }],
  print: { back: "YOUR PRINT" },
},
```

Use an existing category or add it to the categories array in the same file. The shop, product page and bag use the same listing. Set `featured: true` for the homepage. For temporary stock changes, use `soldOutSizes: ["M"]` or `soldOut: true`. For a branded print, use `{ logo: true }` as the front or back artwork.

## Use your own photos

1. Put the photos in `images/`, for example `your-print-front.webp` and `your-print-back.webp`.
2. Import them at the top of `products.ts`.
3. On the matching colour, set `images: [frontPhoto, backPhoto]`. The first photo is the cover. Each colour can have its own gallery.

To change the campaign, replace `images/night-moth.webp` or change the image import in `site.ts`. Update `hero.alt` and `hero.caption` to describe the new picture.

## Update contact and store information

The `whatsappNumber` setting takes the country code and number as digits. It feeds checkout, custom enquiries and the footer. The `marketing` object controls the marketing contact and email link.

Review the values marked as placeholders against your actual prices, measurements and fulfilment terms before taking orders. After editing, run `npm run dev` to preview, then rebuild and deploy the storefront to publish your changes.
