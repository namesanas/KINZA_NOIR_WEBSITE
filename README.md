# KINZA NOIR — website

A clean, fast storefront. Customers add tees to a bag, enter their delivery details, and the
whole order opens in WhatsApp, already written and ready to send to you.

---

## Update the storefront

Start in [content/](content/README.md). That folder contains the catalog, campaign and product images, needle artwork, customer contacts, storefront copy, stock, shipping settings and the size chart. Its guide includes a listing you can copy.

## ▶️ Run it on your computer

```bash
npm install      # first time only
npm run dev      # open http://localhost:3000 — edits show up live
```

## 🚀 Put it online (free)

```bash
npm run build    # makes the finished website in the /out folder
```

Then pick one:
- **Netlify:** drag the `out` folder onto <https://app.netlify.com/drop>.
- **Vercel:** import the project from GitHub. It detects Next.js automatically.
- **GitHub Pages:** upload the contents of `out`.

After any edit, run `npm run build` again and re-upload (Vercel and Netlify-from-GitHub do this
automatically when you push).

---

## How ordering works
1. The customer picks colour, size and quantity, then taps **Add to bag** or **Order now on WhatsApp**.
2. In the bag they tap **Checkout** and fill in name, mobile number, address, city, PIN code and payment choice.
   The form checks for a 10-digit phone and a 6-digit PIN.
3. **Send order on WhatsApp** opens WhatsApp with the full order: an order ID (e.g. `KN-261128-4821`),
   items, sizes, quantities, subtotal, shipping, total, address and payment choice.
4. You reply on WhatsApp to confirm payment and dispatch.

The bag and the customer's details are saved in their own browser, so nothing is lost on refresh.
There's no database and no server: nothing to maintain or pay for.

## Custom print studio

At `/custom/`, a customer can preview a base colour, short print text and placement, then share the quantity and artwork brief with the studio on WhatsApp. The customer attaches reference images in the chat. The studio confirms artwork and pricing before production.

The homepage campaign image is a generated lookbook mockup in `content/images/`. The catalogue uses garment illustrations until you add product photos.

## Project map (you usually won't need these)
```
app/          pages: home, shop, product/[slug], 404
components/   header, footer, bag drawer, product card/page, logo, animations
lib/          prices, totals, WhatsApp message builder
```
The header, browser icon and branded garment illustrations share the needle artwork in `content/brand/`.
