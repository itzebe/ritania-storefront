import Link from "next/link";
import { getProducts, categoryCounts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { brand, whatsappLink } from "@/lib/brand";

export const revalidate = 60;

const palette = [
  { name: "Charcoal", hex: "#33363b" },
  { name: "Camel", hex: "#b08a5e" },
  { name: "Stone", hex: "#cbc0ae" },
  { name: "Midnight", hex: "#1b2433" },
];

const steps = [
  {
    n: "01",
    title: "Choose the piece and the size",
    body: "Every piece says who it is cut for and which sizes it comes in. Unsure between two? Send your measurements on WhatsApp and we will tell you which to take.",
  },
  {
    n: "02",
    title: "Pay on the site, in Naira",
    body: "Card, bank transfer or USSD through Paystack, or order on WhatsApp and pay by transfer. Nothing is packed until the payment is confirmed.",
  },
  {
    n: "03",
    title: "Delivered, nationwide",
    body: "Lagos in 1–2 working days, elsewhere by waybill in 2–4. You get the tracking details on WhatsApp the day it is sent.",
  },
];

export default async function HomePage() {
  const products = await getProducts();
  const newIn = products.slice(0, 4);
  const counts = categoryCounts(products);

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="shell pt-8 pb-16 md:pt-14 md:pb-24">
        <div className="grid gap-12 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7 md:pb-6">
            <p className="label flex items-center gap-3 text-muted">
              <span className="h-px w-8 bg-clay" aria-hidden="true" />
              Lagos · since {brand.established}
            </p>
            <h1 className="mt-5 text-display enter">
              Dressed quietly.
              <br />
              <span className="italic text-clay">Noticed</span> anyway.
            </h1>
            <p className="mt-6 max-w-[42ch] text-lg text-ink-2 enter enter-2">
              Quiet luxury in wool, linen and cotton — tailored trousers, shirts, sets and occasion
              pieces for women and men. Short runs, sold from Lagos, delivered nationwide.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 enter enter-3">
              <Link href="/shop" className="btn btn-solid">
                Shop the collection
              </Link>
              <a
                href={whatsappLink(`Hello ${brand.name}, I would like help choosing a piece.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line"
              >
                Order on WhatsApp
              </a>
            </div>
            <dl className="mt-10 grid max-w-sm grid-cols-3 gap-4 border-t border-line pt-5">
              {[
                ["Based in", "Lagos"],
                ["Ships", "Nationwide"],
                ["Payment", "Card · Transfer"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-[0.5625rem] text-muted">{k}</dt>
                  <dd className="mt-1 text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-5">
            <div className="border border-line">
              <p className="label flex items-center justify-between border-b border-line px-4 py-3 text-[0.5625rem] text-muted">
                The palette
                <span>Wool · Linen · Cotton</span>
              </p>
              <ul>
                {palette.map(({ name, hex }) => (
                  <li key={name} className="flex items-stretch border-b border-line">
                    <span aria-hidden="true" className="w-1/2" style={{ backgroundColor: hex }} />
                    <span className="flex w-1/2 items-center justify-between gap-3 px-4 py-7">
                      <span className="font-display text-xl">{name}</span>
                      <span className="label text-[0.5rem] text-muted">{hex}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="px-4 py-3 text-xs text-muted">
                Every piece is listed in the colours it actually comes in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── New in ─────────────────────────────────────────────────────── */}
      <section className="shell border-t border-line pt-10 pb-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="label text-muted">New in</p>
            <h2 className="mt-2 text-2xl">This week’s pieces</h2>
          </div>
          <Link href="/shop" className="label link-underline shrink-0">
            All pieces →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {newIn.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 2} />
          ))}
        </div>
      </section>

      {/* ── Category index ─────────────────────────────────────────────── */}
      <section className="shell border-t border-line py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="label text-muted">Index</p>
            <h2 className="mt-2 text-2xl">
              Four ways
              <br />
              to dress
            </h2>
            <p className="mt-4 max-w-[26ch] text-sm text-muted">
              The collection is small on purpose. Four categories, restocked when a run sells out.
            </p>
          </div>

          <ul className="md:col-span-9">
            {counts.map(({ category, count }, i) => (
              <li key={category} className="border-t border-line last:border-b">
                <Link
                  href={`/shop?category=${encodeURIComponent(category)}`}
                  className="group flex items-baseline justify-between gap-6 py-5 transition-colors hover:bg-paper-2/60 md:px-4"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="label text-[0.5625rem] text-clay">0{i + 1}</span>
                    <span className="font-display text-3xl transition-transform duration-300 group-hover:translate-x-1.5 md:text-4xl">
                      {category}
                    </span>
                  </span>
                  <span className="flex items-baseline gap-5">
                    <span className="label text-[0.5625rem] text-muted">
                      {count} {count === 1 ? "piece" : "pieces"}
                    </span>
                    <span aria-hidden="true" className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Editorial band ─────────────────────────────────────────────── */}
      <section className="bg-moss text-paper">
        <div className="shell grid gap-10 py-16 md:grid-cols-12 md:items-end md:gap-12 md:py-24">
          <div className="md:col-span-7">
            <p className="label text-paper/60">The label</p>
            <p className="mt-6 font-display text-3xl leading-[1.15] md:text-[2.75rem]">
              No logos. No print. Just the weight of the cloth, the line of the shoulder, and a
              trouser that holds its crease until you take it off.
            </p>
          </div>
          <div className="md:col-span-5 md:pb-2">
            <p className="max-w-[38ch] text-paper/80">
              Wool, linen and cotton in colours that work together, bought in short runs. When a run
              is gone it is gone — the next cloth is rarely the same shade.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="btn border-paper bg-paper text-ink hover:border-paper hover:bg-transparent hover:text-paper"
              >
                Read the label story
              </Link>
              <Link
                href="/shop"
                className="btn border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink"
              >
                See what is in stock
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── How ordering works ─────────────────────────────────────────── */}
      <section className="shell py-20">
        <div className="max-w-xl">
          <p className="label text-muted">Ordering</p>
          <h2 className="mt-2 text-3xl">Three steps, no DMs required.</h2>
        </div>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((step) => (
            <li key={step.n} className="border-t border-ink pt-5">
              <p className="label text-clay">{step.n}</p>
              <h3 className="mt-3 text-xl">{step.title}</h3>
              <p className="mt-2 max-w-[34ch] text-sm text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-muted">
          Prefer to talk first?{" "}
          <a href={whatsappLink(`Hello ${brand.name}, I would like to order.`)} className="link-underline" target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp
          </a>{" "}
          — a person replies, usually within the hour.
        </p>
      </section>

      {/* ── Closing ────────────────────────────────────────────────────── */}
      <section className="shell pb-4">
        <div className="grid items-center gap-8 border-y border-line py-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2 className="text-2xl md:text-3xl">Is your size not listed?</h2>
            <p className="mt-3 max-w-[52ch] text-muted">
              Ask us. If the style and the cloth allow it, a piece can be made in your size — and we
              will tell you honestly if it cannot.
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <a
              href={whatsappLink(`Hello ${brand.name}, is my size available for a piece I like?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              Ask about sizing
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
