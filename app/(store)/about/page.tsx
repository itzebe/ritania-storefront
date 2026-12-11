import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/jsonld";
import { GarmentFlat } from "@/components/garment-flat";
import { breadcrumbs } from "@/lib/jsonld";
import {
  brand,
  hasEmail,
  hasTiktok,
  replyTime,
  tiktokHandle,
  tiktokUrl,
  whatsappLink,
} from "@/lib/brand";

export const metadata: Metadata = {
  title: "The label",
  description: `${brand.nameFull} is a clothing label in ${brand.city}, ${brand.country}: quiet luxury in wool, linen and cotton for women and men, sold online with delivery nationwide.`,
  alternates: { canonical: "/about" },
};

const promises = [
  {
    n: "01",
    title: "Sizes on every piece",
    body: "Every piece says who it is cut for — women, men or unisex — and the sizes it comes in. Ask for the measurements of any piece and we send them before you pay.",
  },
  {
    n: "02",
    title: "Confirmed before you pay",
    body: "Your size, the delivery fee and the total are confirmed on WhatsApp before money changes hands. Nothing is guessed.",
  },
  {
    n: "03",
    title: "Pay how you like",
    body: "Card, bank transfer or USSD on the page, or order on WhatsApp and pay by transfer as before.",
  },
  {
    n: "04",
    title: "Delivered nationwide",
    body: "Lagos in one to two working days, the rest of Nigeria by waybill, with tracking details the day it is sent.",
  },
];

const atAGlance = [
  { term: "Sizes", detail: "UK 6–14, waist 30–38, S–XXL" },
  { term: "Cloth", detail: "Wool, linen, cotton" },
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
            <p className="eyebrow">
              The label · {brand.city}
              {brand.established ? ` · since ${brand.established}` : ""}
            </p>
            <h1 className="mt-3 text-display">
              Dressed quietly.
              <br />
              Worn properly.
            </h1>
          </div>
          <div className="md:col-span-5 md:pb-3">
            <p className="text-lg text-ink-2">
              {brand.name} is {brand.byline.replace(/^by /, "")}&apos;s label: quiet luxury cut for
              women and men, for a real week — the office, a wedding, church, a Friday night.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <div
              className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden p-6 md:aspect-[16/11] md:p-8"
              style={{ backgroundColor: "#ded5c6", color: "#121110" }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 80% at 50% -10%, rgba(255,255,255,0.5), rgba(255,255,255,0) 62%)",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-4 border md:inset-5"
                style={{ borderColor: "rgba(18,17,16,0.14)" }}
              />
              <GarmentFlat
                category="Occasion"
                name="Blazer"
                className="absolute left-1/2 top-1/2 w-[52%] max-w-[22rem] -translate-x-1/2 -translate-y-1/2 opacity-90"
              />
              <p className="relative label text-[0.5625rem] text-ink/60">The house</p>
              <p className="relative label text-[0.5625rem] text-ink/60">
                {brand.city} · since {brand.established}
              </p>
            </div>
          </div>
          <div className="md:col-span-5">
            <p className="text-ink-2">
              Until now the collection lived in WhatsApp threads and screenshots: ask for the price,
              wait for a reply, send a transfer, hope the size is still there. This site is the same
              catalogue with the answers written down — the sizes, what is left, and how to pay.
            </p>
            <p className="mt-4 text-ink-2">
              What we sell is deliberately plain: wool trousers that hold a crease, linen that
              breathes in Lagos heat, poplin that presses sharp. No prints, no logos — the cut and
              the cloth are meant to do the talking.
            </p>
            <p className="mt-4 text-ink-2">
              We are online only — there is no shop to walk into. You order here or on WhatsApp, and
              the piece is delivered or sent by waybill.
            </p>
            <p className="mt-4 text-ink-2">
              What has not changed: it is still a person on the other end of the message, {replyTime}.
              If something is not clear, ask.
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
            <p className="eyebrow">Talk to us</p>
            <h2 className="mt-2 text-2xl">Message the label.</h2>
            <p className="mt-4 text-muted">
              Sizing, fabric, delivery, or a piece you saw somewhere else — send a message and a
              person will answer, {replyTime}.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappLink(`Hello ${brand.name}, I have a question about a piece.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                Message on WhatsApp
              </a>
              {hasTiktok ? (
                <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  TikTok {tiktokHandle}
                </a>
              ) : null}
              {hasEmail ? (
                <a href={`mailto:${brand.email}`} className="btn btn-line">
                  {brand.email}
                </a>
              ) : null}
            </div>

            <p className="mt-6 text-sm text-muted">
              No walk-in shop — orders are taken online and sent by courier or waybill.
            </p>
          </div>
          <div className="md:col-span-7">
            <div className="flex aspect-[4/3] items-end bg-ink p-6 text-paper md:p-8">
              <p className="font-display text-2xl leading-snug md:text-3xl">
                “If it needs a logo to be noticed, it is not for us.”
              </p>
            </div>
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
