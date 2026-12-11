import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs } from "@/lib/jsonld";
import { brand, whatsappLink } from "@/lib/brand";

export const metadata: Metadata = {
  title: "The studio",
  description:
    "ÀSÀ is a Lagos ready-to-wear label working with adire from Abeokuta and aso-oke from Iseyin. Small runs, cut and sewn in Surulere.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    n: "01",
    title: "Cloth first",
    body: "We buy fabric before we draw a collection. Adire from dyers in Abeokuta, aso-oke from weavers in Iseyin, cotton poplin from Balogun market. The cloth decides the cut.",
  },
  {
    n: "02",
    title: "Small runs",
    body: "Twenty pieces, sometimes ten. Enough to keep the studio busy, small enough that nothing ends up in a landfill in another country.",
  },
  {
    n: "03",
    title: "Cut for real bodies",
    body: "XS to XL as standard, made to measure at no extra cost. The fit is closer at the shoulder and roomier at the hip than European sizing.",
  },
  {
    n: "04",
    title: "Paid properly",
    body: "Cutters, beaders and tailors in the studio are paid weekly, not per piece. It is slower and it costs more, and it is the only way we want to work.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", href: "/" }, { name: "The studio", href: "/about" }])} />

      <section className="shell py-14">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label text-muted">Since {brand.established} · {brand.city}</p>
            <h1 className="mt-3 text-display">
              A small studio
              <br />
              in Surulere.
            </h1>
          </div>
          <div className="md:col-span-5 md:pb-3">
            <p className="text-lg text-ink-2">
              We make clothes for people who already know what suits them — and for people still
              working it out. Both are welcome.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="relative aspect-[4/3] md:col-span-7 md:aspect-[16/11]">
            <Image
              src="/uploads/adire-stack.jpg"
              alt="A stack of hand-dyed adire cloth in indigo, rust and green"
              fill
              priority
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-5">
            <p className="text-ink-2">
              ÀSÀ began with three tailors, one industrial machine and a market stall&apos;s worth of
              adire. The first collection was fourteen dresses sold entirely through WhatsApp. Nine
              years later the studio is bigger, the runs are still small, and most customers still
              arrive through a message rather than a search.
            </p>
            <p className="mt-4 text-ink-2">
              What has not changed: we buy the cloth first, we cut in the studio, and we would rather
              make twenty pieces properly than two thousand quickly.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-5">
              <div>
                <dt className="label text-[0.5625rem] text-muted">Since</dt>
                <dd className="mt-1 font-display text-xl">{brand.established}</dd>
              </div>
              <div>
                <dt className="label text-[0.5625rem] text-muted">In the studio</dt>
                <dd className="mt-1 font-display text-xl">11</dd>
              </div>
              <div>
                <dt className="label text-[0.5625rem] text-muted">Pieces per run</dt>
                <dd className="mt-1 font-display text-xl">20</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50">
        <div className="shell grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.n}>
              <p className="label text-clay">{v.n}</p>
              <h2 className="mt-3 text-xl">{v.title}</h2>
              <p className="mt-2 text-sm text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label text-muted">Visit</p>
            <h2 className="mt-2 text-2xl">The studio is open.</h2>
            <p className="mt-4 text-muted">
              Come and try pieces on. Message ahead and we will set aside your size, or bring the
              cloth you want us to work with.
            </p>
            <address className="mt-6 not-italic leading-relaxed">
              {brand.address.street}
              <br />
              {brand.address.locality}, {brand.address.region}
              <br />
              {brand.hours}
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${brand.address.street}, ${brand.address.locality}, ${brand.address.region}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line"
              >
                Open in Maps
              </a>
              <a
                href={whatsappLink(`Hello ${brand.name}, I would like to visit the studio.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                Book a visit
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] md:col-span-7">
            <Image
              src="/uploads/studio-shop.jpg"
              alt="Finished pieces on the rail at the studio entrance in Surulere"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="shell pb-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-muted">Ready to see what is in the studio right now?</p>
          <Link href="/shop" className="btn btn-solid">
            Shop the collection
          </Link>
        </div>
      </section>
    </>
  );
}
