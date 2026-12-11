import Link from "next/link";
import { getProducts, categoryCounts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { GarmentPlate } from "@/components/garment-plate";
import { Reveal } from "@/components/reveal";
import { brand, whatsappLink } from "@/lib/brand";
import { naira } from "@/lib/money";

export const revalidate = 60;

const steps = [
  {
    n: "01",
    title: "Choose the piece",
    body: "Every piece states who it is cut for and the sizes it comes in. Unsure between two? Send your measurements and we will tell you which to take.",
  },
  {
    n: "02",
    title: "Pay in Naira",
    body: "Card, bank transfer or USSD through Paystack — or order on WhatsApp and pay by transfer. Nothing is packed until payment is confirmed.",
  },
  {
    n: "03",
    title: "Delivered nationwide",
    body: "Lagos in one to two working days, elsewhere by waybill in two to four. Tracking details reach you the day it leaves us.",
  },
];

export default async function HomePage() {
  const products = await getProducts();
  const newIn = products.slice(0, 4);
  const counts = categoryCounts(products);
  const hero = products.find((p) => p.featured) ?? products[0];

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="shell grid items-center gap-12 pb-16 pt-10 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pb-16 lg:pt-12">
        <div className="lg:col-span-6 lg:pb-6">
          <p className="eyebrow fade-in" style={{ "--d": "80ms" } as React.CSSProperties}>
            Lagos · Est. {brand.established}
          </p>

          <h1 className="mt-6 text-display">
            <span className="mask-line">
              <span style={{ "--d": "120ms" } as React.CSSProperties}>Quiet luxury,</span>
            </span>
            <span className="mask-line">
              <span style={{ "--d": "260ms" } as React.CSSProperties}>
                cut for <em className="italic text-clay">everyone</em>.
              </span>
            </span>
          </h1>

          <p
            className="mt-8 max-w-[40ch] text-[1.0625rem] leading-relaxed text-ink-2 fade-in"
            style={{ "--d": "520ms" } as React.CSSProperties}
          >
            Wool, linen and cotton — trousers, shirts, sets and occasion pieces for women and men.
            Cut in short runs, sold from Lagos, delivered nationwide.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-3 fade-in"
            style={{ "--d": "640ms" } as React.CSSProperties}
          >
            <Link href="/shop" className="btn btn-solid">
              <span>Shop the collection</span>
            </Link>
            <a
              href={whatsappLink(`Hello ${brand.name}, I would like help choosing a piece.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <span>Order on WhatsApp</span>
            </a>
          </div>

          <ul
            className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-[0.6875rem] uppercase tracking-[0.16em] text-muted fade-in"
            style={{ "--d": "760ms" } as React.CSSProperties}
          >
            <li>Nationwide delivery</li>
            <li>Card · transfer · USSD</li>
            <li>Short runs only</li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="fade-in" style={{ "--d": "200ms" } as React.CSSProperties}>
            <Link href={`/product/${hero.slug}`} className="group block">
              <div className="media aspect-[4/5] w-full lg:max-h-[calc(100svh-19rem)]">
                <div className="h-full w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                  <GarmentPlate
                    colours={hero.colours}
                    category={hero.category}
                    name={hero.name}
                    variant="hero"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <p className="text-sm">
                  {hero.name}
                  <span className="text-muted"> · {hero.colours[0]}</span>
                </p>
                <p className="price text-sm text-muted">{naira(hero.price)}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── New in ─────────────────────────────────────────────────────── */}
      <section className="shell border-t border-line pt-12 pb-20 lg:pt-16">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">New in</p>
            <h2 className="mt-3 text-2xl">This week’s pieces</h2>
          </div>
          <Link href="/shop" className="label link-line shrink-0 text-[0.625rem]">
            All pieces
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {newIn.map((product, i) => (
            <Reveal key={product.id} delay={i * 90}>
              <ProductCard product={product} priority={i < 2} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── The label ──────────────────────────────────────────────────── */}
      <section className="bg-moss text-paper">
        <div className="shell grid gap-12 py-20 md:grid-cols-12 md:items-end md:py-28">
          <Reveal className="md:col-span-7">
            <p className="eyebrow text-paper/55">The label</p>
            <p className="mt-8 text-2xl leading-[1.12] md:text-[2.6rem]">
              No logos. No print. Just the weight of the cloth, the line of the shoulder, and a
              trouser that holds its crease until you take it off.
            </p>
          </Reveal>

          <Reveal delay={140} className="md:col-span-4 md:col-start-9">
            <p className="max-w-[36ch] text-paper/75">
              Wool, linen and cotton in colours that work together, bought in short runs. When a run
              is gone it is gone — the next cloth is rarely the same shade.
            </p>
            <Link href="/about" className="btn btn-light mt-9">
              <span>Read the label</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Categories ─────────────────────────────────────────────────── */}
      <section className="shell py-20 lg:py-24">
        <Reveal>
          <p className="eyebrow">The collection</p>
          <h2 className="mt-3 max-w-[18ch] text-2xl">Four ways to dress</h2>
        </Reveal>

        <ul className="mt-10 border-t border-line">
          {counts.map(({ category, count }, i) => (
            <Reveal key={category} delay={i * 70}>
              <li className="border-b border-line">
                <Link
                  href={`/shop?category=${encodeURIComponent(category)}`}
                  className="group flex items-center justify-between gap-6 py-7"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="price text-[0.625rem] text-muted">0{i + 1}</span>
                    <span className="display text-[2rem] leading-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 md:text-[2.75rem]">
                      {category}
                    </span>
                  </span>
                  <span className="flex items-baseline gap-6 text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
                    {count} {count === 1 ? "piece" : "pieces"}
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-500 group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ── Ordering ───────────────────────────────────────────────────── */}
      <section className="border-y border-line bg-paper-2/60">
        <div className="shell py-20">
          <Reveal>
            <p className="eyebrow">Ordering</p>
            <h2 className="mt-3 text-2xl">Three steps, no DMs required.</h2>
          </Reveal>

          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 110}>
                <li className="border-t border-ink pt-6">
                  <p className="price text-[0.625rem] text-clay">{step.n}</p>
                  <h3 className="mt-4 text-xl">{step.title}</h3>
                  <p className="mt-3 max-w-[34ch] text-sm text-muted">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={200}>
            <p className="mt-12 text-sm text-muted">
              Prefer to talk first?{" "}
              <a
                href={whatsappLink(`Hello ${brand.name}, I would like to order.`)}
                className="link-underline text-ink"
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us on WhatsApp
              </a>{" "}
              — a person replies, usually within the hour.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Closing ────────────────────────────────────────────────────── */}
      <section className="shell py-20">
        <Reveal className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-2xl md:text-3xl">Is your size not listed?</h2>
            <p className="mt-4 max-w-[52ch] text-muted">
              Ask us. If the style and the cloth allow it, a piece can be made in your size — and we
              will tell you honestly if it cannot.
            </p>
          </div>
          <div className="md:col-span-5 md:text-right">
            <a
              href={whatsappLink(`Hello ${brand.name}, is my size available for a piece I like?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              <span>Ask about sizing</span>
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
