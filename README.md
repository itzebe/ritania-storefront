# Ritania by Nancy Imperio — storefront

A complete clothing storefront for a Lagos ready-to-wear label: editorial shop, working cart,
Paystack checkout in Naira, and a password-protected product manager so the owner can add a piece
and its price without touching code.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript. No paid services, no
database, no card required to run or deploy.

---

## What is in here

| Area | Route | Notes |
| --- | --- | --- |
| Home | `/` | Hero, new-in rail, category index, studio story, how ordering works |
| Shop | `/shop` | Search, category filters, sort — all in the URL, works without JS |
| Product | `/product/[slug]` | Gallery, sizes, stock, accordions, related pieces, Product JSON-LD |
| Bag | `/cart` | Line editing, delivery zone, customer details, Paystack or WhatsApp |
| Receipt | `/order/[reference]` | Verifies the payment server-side, then shows the receipt |
| About | `/about` | The label, how ordering works, visiting address |
| Size guide | `/size-guide` | Measurements in centimetres, how to measure |
| Delivery & returns | `/delivery-returns` | Zones, fees, timings, return policy |
| Questions | `/faq` | Ten real answers, also emitted as FAQPage schema |
| Image credits | `/credits` | Licence and author for every placeholder photograph |
| Product manager | `/admin` | Add, edit, delete pieces; read paid orders |
| Machine-readable | `/llms.txt`, `/feed.xml`, `/sitemap.xml`, `/robots.txt` | For AI assistants, Google Merchant, crawlers |

---

## Run it locally

```bash
npm install
cp .env.example .env.local   # then edit the values
npm run dev                  # http://localhost:3000
```

Production check:

```bash
npm run lint && npm run typecheck && npm run build && npm start
```

---

## Environment variables

Copy `.env.example` to `.env.local` for local work, and add the same keys in
**Vercel → Project → Settings → Environment Variables** for production.

### Public (safe to expose — they are inlined into the HTML)

| Key | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` — used in canonicals, sitemap, JSON-LD |
| `NEXT_PUBLIC_WHATSAPP` | Digits only, with country code: `2348012345678` |
| `NEXT_PUBLIC_BRAND_NAME` | Wordmark: `Ritania` |
| `NEXT_PUBLIC_BRAND_BYLINE` | `by Nancy Imperio` |
| `NEXT_PUBLIC_BRAND_NAME_FULL` | `Ritania by Nancy Imperio` |
| `NEXT_PUBLIC_TAGLINE` | One line under the name in the footer |
| `NEXT_PUBLIC_BRAND_ESTABLISHED` | Optional year, shown as "since 2019". Leave blank to hide |
| `NEXT_PUBLIC_HOURS` | Optional: `Mon–Sat 10:00–19:00`. Leave blank to hide |
| `NEXT_PUBLIC_EMAIL` | `hello@yourdomain.com` |
| `NEXT_PUBLIC_INSTAGRAM` | Instagram handle |
| `NEXT_PUBLIC_ADDRESS_STREET` / `_LOCALITY` / `_REGION` | Studio address |
| `NEXT_PUBLIC_DEMO_MODE` | `1` shows the "sample pieces" notice. Set to `0` once your own pieces are live |

### Private (server only — never prefix with `NEXT_PUBLIC_`)

| Key | What it is |
| --- | --- |
| `ADMIN_PASSWORD` | Password for `/admin`. Use a long random string |
| `ADMIN_SESSION_SECRET` | Random 32+ characters; signs the admin cookie |
| `PAYSTACK_SECRET_KEY` | `sk_live_…` or `sk_test_…` from your Paystack dashboard |
| `GITHUB_TOKEN` | Fine-grained token with **Contents: Read and write** on this repo only |
| `GITHUB_REPO` | `yourname/ritania-storefront` |
| `GITHUB_BRANCH` | `main` (default) |

---

## Deploy to Vercel (free tier, no card)

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → import the repo**. Framework is detected automatically.
3. Add the environment variables above (Production and Preview).
4. Deploy. Add your domain under **Settings → Domains**.

Nothing else is needed: there is no database, no queue and no cron.

---

## How the product manager saves changes

Vercel's filesystem is read-only, so `/admin` writes through the **GitHub Contents API** into
`data/products.json`. Every save is a commit, which gives you a full history and an easy undo.

Create the token at **GitHub → Settings → Developer settings → Fine-grained tokens**:

- Repository access: **Only select repositories** → this repo
- Permissions: **Contents → Read and write**
- Nothing else

Without the token the shop still runs, but `/admin` is read-only and says so.

In local development (`npm run dev`) writes go straight to the files on disk, so you can try the
editor without a token.

**Images** are resized to 1600px and converted to WebP in the browser before upload, then written
to `public/uploads/` the same way.

---

## Payments (Paystack, Naira)

1. Create a free Paystack account and complete the business verification.
2. Copy the **secret key** into `PAYSTACK_SECRET_KEY`.
3. That is it. `/api/checkout` recalculates the total server-side from the catalogue, starts the
   transaction, and `/order/[reference]` verifies it with Paystack before showing a receipt.

Money never touches the site: cards, bank transfer and USSD are handled on Paystack's page.
Without a key the bag automatically offers "Order on WhatsApp" instead, so nothing breaks.

To collect money you must also add your **settlement bank account** in Paystack — that is a
Paystack requirement, not a code change.

---

## Adding a piece

1. Go to `/admin`, sign in with `ADMIN_PASSWORD`.
2. **Add a piece** → name, price in Naira, category, summary, description, sizes, colours, stock.
3. Add photos (first photo is the cover; drag order with the arrows).
4. **Publish piece**. The shop, sitemap, `llms.txt` and product feed update within a minute.

Leave **stock** blank for made-to-order pieces. Set it to `0` to show "Sold out".

The same screen lists **paid orders** with the customer, phone, items and delivery zone.

---

## Being found by Google and by AI assistants

- **Structured data**: `ClothingStore` (address, hours, payment methods), `Product` with price,
  availability, sizes and `ItemCondition`, `BreadcrumbList`, `ItemList`, `FAQPage`.
- **`/llms.txt`**: a plain-text catalogue written for language models — every piece, price, size,
  delivery fee and policy in one file, with a note on how to cite it.
- **`/feed.xml`**: RSS 2.0 with Google Merchant fields (`g:price`, `g:availability`, …) so the
  products can be listed in Google Shopping.
- **`/sitemap.xml`** and **`/robots.txt`**: robots.txt explicitly allows the major AI crawlers.
- **Metadata**: canonical URLs, Open Graph and Twitter cards, per-product titles and descriptions.
- **Semantic HTML**: one `h1` per page, real headings, labels tied to inputs, tables with
  captions — the things assistants and screen readers both rely on.

`NEXT_PUBLIC_SITE_URL` must be your real domain, otherwise canonicals point at localhost.

---

## Replacing the demo content

- **Photography**: the images in `public/uploads/` are openly licensed placeholders (see
  `/credits`). Replace them with the brand's own photos before selling — and delete that page or
  keep it accurate. Product photos are best at 4:5, roughly 1200×1500.
- **Pieces and prices**: edit in `/admin`, or edit `data/products.json` directly.
- **Copy**: brand details live in `lib/brand.ts`; delivery zones and fees in `lib/shipping.ts`;
  FAQ answers in `lib/faq.ts`; size tables in `app/(store)/size-guide/page.tsx`.
- **Demo notice**: set `NEXT_PUBLIC_DEMO_MODE=0` once real pieces are in.

---

## Design decisions

- Bone paper (`#f7f2e7`), ink, one clay accent, deep moss for full-bleed bands. No gradients,
  no glass, no rounded cards — hairlines and typography carry the hierarchy.
- Fraunces for display, Inter Tight for text, IBM Plex Mono for labels and prices.
- Every interactive element has hover, focus-visible, active and disabled states; the focus ring is
  a 2px clay outline and is never removed.
- The bag is an external store over `localStorage`, so it survives reloads, syncs across tabs, and
  never mismatches during hydration.
- Loading, empty, error and sold-out states exist for every asynchronous surface (bag, checkout,
  newsletter, admin).

---

## Known limits (honest list)

- **Stock is per piece, not per size.** A size selector cannot know that XS is gone.
- **No webhook.** The receipt page verifies the transaction on return; if a customer closes the tab
  mid-payment the order is still in the Paystack dashboard but not in `data/orders.json`.
- **Orders and subscribers are single JSON files** written through GitHub. Fine for a studio doing
  a few orders a day; a high-volume shop should move to a real database.
- **No international shipping** — the zones cover Nigeria only, deliberately.
- **Placeholder photography** is openly licensed (CC0 / CC BY / CC BY-SA) and must be replaced
  before launch. Share-alike images keep their licence if you keep them.
- **Email** is not sent by the site. Paystack sends the payment receipt; order updates happen on
  WhatsApp.

---

## Licence

Application code: use it as you like. Photographs: see `/credits`.
