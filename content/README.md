# Edit the storefront

Make day-to-day store changes in this folder.

| What you want to change | Where to edit |
| --- | --- |
| Edit customisable garments, default wording, artwork colour, placement or quote pricing | [print-collection.ts](print-collection.ts) |
| Add a Drop 01 listing, set a price, change colours or sizes, mark stock sold out | [products.ts](products.ts) |
| Change category filters, featured products or their display order | [products.ts](products.ts) |
| Replace product photos or the homepage campaign image | [images/](images/) |
| Change the homepage, lookbook caption, custom studio, navigation, footer, FAQs or announcement | [site.ts](site.ts) |
| Update WhatsApp, the marketing contact, payment methods, shipping fees, exchange policy or size chart | [site.ts](site.ts) |
| Turn sending orders to KINZA HQ on or off, or set the Turnstile (bot check) key | [site.ts](site.ts) → `hq` |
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

## Edit a personalised garment

The six studio mockups and their default inscriptions are listed in `print-collection.ts`. Set `customPrint.text` to your sample wording (up to 28 characters). Customers can change it on the product page. The selected motif, word placement and ink colour are shared by the collection, product and bag previews. The available motifs are `metro`, `flower`, `pennant`, `orbit`, `rally` and `moth`.

Keep a blank front-facing garment photo in `images/collection/`. Use a 4:5 crop. On an 800 × 1000 canvas, `x` and `y` set the print centre and `width` scales the design. Additional photos can show other views. Set `price: null` to collect size requests and send the whole bag for a WhatsApp quote. Enter a rupee price once confirmed to enable ordinary checkout. Use the sizes your supplier can fulfil.

## Use your own photos

1. Put the photos in `images/`, for example `your-print-front.webp` and `your-print-back.webp`.
2. Import them at the top of `products.ts`.
3. On the matching colour, set `images: [frontPhoto, backPhoto]`. The first photo is the cover. Each colour can have its own gallery.

To change the campaign, replace `images/night-moth.webp` or change the image import in `site.ts`. Update `hero.alt` and `hero.caption` to describe the new picture.

## Update contact and store information

The `whatsappNumber` setting takes the country code and number as digits. It feeds checkout, custom enquiries and the footer. The `marketing` object controls the marketing contact and email link.

Review the values marked as placeholders against your actual prices, measurements and fulfilment terms before taking orders. After editing, run `npm run dev` to preview, then rebuild and deploy the storefront to publish your changes.
