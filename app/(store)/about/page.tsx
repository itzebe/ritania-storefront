import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs } from "@/lib/jsonld";
import { brand, hasAddress, hasEmail, hasInstagram, instagramHandle, instagramUrl, whatsappLink } from "@/lib/brand";

export const metadata: Metadata = {
  title: "The label",
  description: `${brand.nameFull} is a ready-to-wear label in ${brand.city}, ${brand.country}. Sizes and measurements written down, prices in Naira, delivery nationwide.`,
  alternates: { canonical: "/about" },
};

const promises = [
  {
    n: "01",
    title: "Sizes written down",
    body: "Every piece lists the sizes it comes in and the body measurements behind them, in centimetres. No guessing from a photo.",
  },
  {
    n: "02",
    title: "Made to measure",
    body: "If your size is not on the rail, send your measurements on WhatsApp and we will cut it to you.",
  },
  {
    n: "03",
    title: "Pay how you like",
    body: "Card, bank transfer or USSD on the page, or order on WhatsApp and pay on transfer as before.",
  },
  {
    n: "04",
    title: "Delivered nationwide",
    body: "Lagos in one to two working days, the rest of Nigeria in two to five, with a tracking message the day it leaves.",
  },
];

const atAGlance = [
  { term: "Sizes", detail: "XS – XL, plus made to measure" },
  { term: "Delivery", detail: "Nationwide in Nigeria" },
  { term: "Payment", detail: "Card, transfer, USSD" },
  { term: "Orders", detail: "On the site or on WhatsApp" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", href: "/" }, { name: "The label", href: "/about" }])} />

      <section className="shell py-14">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="label text-muted">
              The label · {brand.city}
              {brand.established ? ` · since ${brand.established}` : ""}
            </p>
            <h1 className="mt-3 text-display">
              Made to be worn,
              <br />
              not saved for.
            </h1>
          </div>
          <div className="md:col-span-5 md:pb-3">
            <p className="text-lg text-ink-2">
              {brand.name} is {brand.byline.replace(/^by /, "")}&apos;s ready-to-wear label. Clothes
              for a real week — work, church, owambe, the school run.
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
              Until now the collection lived in WhatsApp threads and screenshots: ask for the price,
              wait for a reply, send a transfer, hope the size is still there. This site is the same
              catalogue with the answers written down — sizes, measurements, what is left in the run.
            </p>
            <p className="mt-4 text-ink-2">
              What has not changed: it is still a person on the other end of the message. If
              something is not clear, ask.
            </p>

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {atAGlance.map((row) => (
                <div key={row.term} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="label text-[0.5625rem] text-muted">{row.term}</dt>
                  <dd className="text-right text-sm">{row.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50">
        <div className="shell grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <div key={p.n}>
              <p className="label text-clay">{p.n}</p>
              <h2 className="mt-3 text-xl">{p.title}</h2>
              <p className="mt-2 text-sm text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label text-muted">{hasAddress ? "Visit" : "Talk to us"}</p>
            <h2 className="mt-2 text-2xl">
              {hasAddress ? "Come and try pieces on." : "Message the label."}
            </h2>
            <p className="mt-4 text-muted">
              {hasAddress
                ? "Message ahead and we will set aside your size, or bring the cloth you want us to work with."
                : "Sizing, fabric, delivery, or a piece you saw somewhere else — send a message and a person will answer."}
            </p>

            {hasAddress ? (
              <address className="mt-6 not-italic leading-relaxed">
                {brand.address.street}
                {brand.address.street ? <br /> : null}
                {brand.address.locality}
                {brand.address.locality ? `, ${brand.address.region}` : brand.address.region}
                {brand.hours ? (
                  <>
                    <br />
                    {brand.hours}
                  </>
                ) : null}
              </address>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-3">
              {hasAddress ? (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    [brand.address.street, brand.address.locality, brand.address.region].filter(Boolean).join(", "),
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-line"
                >
                  Open in Maps
                </a>
              ) : null}
              <a
                href={whatsappLink(`Hello ${brand.name}, I have a question about a piece.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                Message on WhatsApp
              </a>
              {hasInstagram ? (
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  {instagramHandle}
                </a>
              ) : null}
              {hasEmail ? (
                <a href={`mailto:${brand.email}`} className="btn btn-line">
                  {brand.email}
                </a>
              ) : null}
            </div>
          </div>
          <div className="relative aspect-[4/3] md:col-span-7">
            <Image
              src="/uploads/studio-shop.jpg"
              alt="Finished pieces on the rail"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="shell pb-8">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-muted">Ready to see what is in stock right now?</p>
          <Link href="/shop" className="btn btn-solid">
            Shop the collection
          </Link>
        </div>
      </section>
    </>
  );
}
