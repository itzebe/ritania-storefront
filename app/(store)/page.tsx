import Image from "next/image";
import Link from "next/link";
import { getProducts, categoryCounts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { brand, whatsappLink } from "@/lib/brand";

export const revalidate = 60;

const steps = [
  {
    n: "01",
    title: "Choose your piece and size",
    body: "Every piece lists the sizes it comes in. Ask for the measurements of the one you want and we will send them before you pay.",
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
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-5 md:pb-8">
            <p className="label flex items-center gap-3 text-muted">
              <span className="h-px w-8 bg-clay" aria-hidden="true" />
              SS26 — Lagos
            </p>
            <h1 className="mt-5 text-display enter">
              Clothes that
              <br />
              hold their
              <br />
              <span className="italic text-clay">shape.</span>
            </h1>
            <p className="mt-6 max-w-[36ch] text-lg text-ink-2 enter enter-2">
              Small-run ready-to-wear in adire, aso-oke and hand-dyed cotton — from Lagos, worn
              from Lekki to Abuja.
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

          <div className="md:col-span-7">
            <figure className="relative">
              <div className="card-media aspect-[4/5] md:aspect-[5/6]">
                <Image
                  src="/uploads/hero.jpg"
                  alt={`Model wearing a ${brand.name} one-shoulder dress in hand-printed blue and coral cotton`}
                  fill
                  priority
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="absolute -bottom-6 left-0 max-w-[19rem] border border-line bg-paper p-4 md:-bottom-8 md:left-6">
                <p className="label text-[0.5625rem] text-clay">Plate 01</p>
                <p className="mt-1.5 text-sm leading-snug">
                  Ìtàn one-shoulder dress, hand-printed cotton.
                </p>
                <Link href="/product/itan-print-maxi" className="label mt-2 inline-block text-[0.5625rem] link-underline">
                  View the piece
                </Link>
              </figcaption>
            </figure>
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
              The collection is small on purpose. Four categories, restocked when the cloth runs out.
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
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[32rem]">
            <Image
              src="/uploads/editorial-street.jpg"
              alt="Two tailors at work in a Lagos workshop, one fitting a blouse on a model"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 md:px-14 lg:px-20">
            <p className="label text-paper/60">The label</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">
              The cloth comes
              <br />
              before the design.
            </h2>
            <p className="mt-6 max-w-[42ch] text-paper/80">
              Adire, aso-oke and hand-dyed cotton, cut to what the cloth wants to be. Pieces come in
              short runs — when a run is gone, the colour rarely comes back the same.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn border-paper bg-paper text-ink hover:border-paper hover:bg-transparent hover:text-paper">
                Read the label story
              </Link>
              <Link href="/shop" className="btn border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink">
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
