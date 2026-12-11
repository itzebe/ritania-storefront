import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/lib/faq";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs, faqLd } from "@/lib/jsonld";
import { brand, whatsappLink } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Sizing, payment, delivery across Nigeria, returns and made-to-measure — the answers to what customers ask most.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={breadcrumbs([{ name: "Home", href: "/" }, { name: "Questions", href: "/faq" }])} />

      <section className="shell py-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label text-muted">Help</p>
            <h1 className="mt-2 text-3xl md:text-4xl">Questions, answered.</h1>
            <p className="mt-4 max-w-[32ch] text-muted">
              If your question is not here, WhatsApp is the fastest way to reach the studio.
            </p>
            <a
              href={whatsappLink(`Hello ${brand.name}, I have a question.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line mt-6"
            >
              Message the studio
            </a>
          </div>

          <div className="md:col-span-8">
            <dl className="divide-y divide-line border-y border-line">
              {faqs.map((item, i) => (
                <div key={item.q} className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <dt className="flex gap-4 sm:col-span-5">
                    <span className="label text-[0.5625rem] text-clay">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-lg leading-snug">{item.q}</span>
                  </dt>
                  <dd className="text-sm text-ink-2 sm:col-span-7">{item.a}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 text-sm text-muted">
              Still unsure?{" "}
              <Link href="/size-guide" className="link-underline">
                Check the size guide
              </Link>{" "}
              or{" "}
              <Link href="/delivery-returns" className="link-underline">
                read the delivery and returns policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
