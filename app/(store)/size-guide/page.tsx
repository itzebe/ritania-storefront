import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs } from "@/lib/jsonld";
import { brand, whatsappLink } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Size guide",
  description:
    "How to measure yourself, typical XS–XL body measurements, and how your size is confirmed on WhatsApp before you pay.",
  alternates: { canonical: "/size-guide" },
};

const rows = [
  { size: "XS", uk: "6", bust: 82, waist: 64, hip: 90 },
  { size: "S", uk: "8", bust: 86, waist: 68, hip: 94 },
  { size: "M", uk: "10", bust: 90, waist: 72, hip: 98 },
  { size: "L", uk: "12", bust: 96, waist: 78, hip: 104 },
  { size: "XL", uk: "14", bust: 102, waist: 84, hip: 110 },
];

export default function SizeGuidePage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", href: "/" }, { name: "Size guide", href: "/size-guide" }])} />

      <section className="shell py-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label text-muted">Fit</p>
            <h1 className="mt-2 text-3xl md:text-4xl">Size guide</h1>
            <p className="mt-4 max-w-[34ch] text-muted">
              Every piece lists the sizes it comes in. Ask us for the measurements of the piece you
              are looking at and we will send them before you pay.
            </p>
            <div className="mt-6 border-t border-line pt-4 text-sm">
              <p className="label text-muted">Between sizes?</p>
              <p className="mt-2 text-ink-2">
                Go up for a relaxed fit, down for a close one. Or send us your bust, waist and hip and
                we will tell you which size to take.
              </p>
              <a
                href={whatsappLink(`Hello ${brand.name}, here are my measurements — which size should I take?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line mt-4"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="min-w-0 md:col-span-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <caption className="label mb-3 text-left text-muted">
                  Typical body measurements in centimetres — a starting point, not a promise
                </caption>
                <thead>
                  <tr className="border-y border-ink">
                    <th scope="col" className="label py-3 pr-4">Size</th>
                    <th scope="col" className="label py-3 pr-4">UK</th>
                    <th scope="col" className="label py-3 pr-4">Bust</th>
                    <th scope="col" className="label py-3 pr-4">Waist</th>
                    <th scope="col" className="label py-3">Hip</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.size} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-mono text-sm font-normal">{r.size}</th>
                      <td className="py-3 pr-4 font-mono text-muted">{r.uk}</td>
                      <td className="py-3 pr-4 font-mono">{r.bust}</td>
                      <td className="py-3 pr-4 font-mono">{r.waist}</td>
                      <td className="py-3 font-mono">{r.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-xl">How to measure</h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-2">
                  <li>
                    <span className="text-muted">Bust —</span> around the fullest part, tape level under
                    the arms.
                  </li>
                  <li>
                    <span className="text-muted">Waist —</span> at the narrowest point, usually just
                    above the navel.
                  </li>
                  <li>
                    <span className="text-muted">Hip —</span> around the fullest part, about 20cm below
                    the waist.
                  </li>
                  <li>Keep the tape snug but not tight, and wear light clothing.</li>
                </ul>
              </div>
              <div>
                <h2 className="text-xl">Confirmed before you pay</h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-2">
                  <li>The measurements of the exact piece you are ordering.</li>
                  <li>Whether your size is still in stock.</li>
                  <li>The delivery fee for your area.</li>
                  <li>The full total, before any money is sent.</li>
                </ul>
              </div>
            </div>

            <p className="mt-10 border-t border-line pt-4 text-sm text-muted">
              Sizes above are a guide only. The measurements of the piece you order are confirmed on
              WhatsApp before payment —{" "}
              <Link href="/shop" className="link-underline">
                browse the collection
              </Link>{" "}
              and ask us about any piece.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
