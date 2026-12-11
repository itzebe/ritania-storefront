import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs } from "@/lib/jsonld";
import { brand, whatsappLink } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Size guide",
  description:
    "How to measure bust, chest, waist and inseam, typical UK 6–14, S–XXL and waist 30–38 measurements, and how your size is confirmed on WhatsApp before you pay.",
  alternates: { canonical: "/size-guide" },
};

const womens = [
  { size: "6", bust: 80, waist: 62, hip: 88 },
  { size: "8", bust: 84, waist: 66, hip: 92 },
  { size: "10", bust: 88, waist: 70, hip: 96 },
  { size: "12", bust: 93, waist: 75, hip: 101 },
  { size: "14", bust: 98, waist: 80, hip: 106 },
];

const tops = [
  { size: "S", chest: 96, waist: 78, shoulder: 44, sleeve: 62 },
  { size: "M", chest: 102, waist: 84, shoulder: 46, sleeve: 63 },
  { size: "L", chest: 108, waist: 90, shoulder: 48, sleeve: 64 },
  { size: "XL", chest: 114, waist: 96, shoulder: 50, sleeve: 65 },
  { size: "XXL", chest: 120, waist: 102, shoulder: 52, sleeve: 66 },
];

const trousers = [
  { waistIn: 30, waistCm: 76, hip: 96, inseam: 78 },
  { waistIn: 32, waistCm: 81, hip: 101, inseam: 79 },
  { waistIn: 34, waistCm: 86, hip: 106, inseam: 80 },
  { waistIn: 36, waistCm: 91, hip: 111, inseam: 81 },
  { waistIn: 38, waistCm: 97, hip: 116, inseam: 82 },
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
              Every piece says who it is cut for. Women&apos;s pieces run UK 6–14, men&apos;s and
              unisex pieces S–XXL, and trousers are sold by waist. Ask us for the measurements of the
              piece you are looking at and we will send them before you pay.
            </p>
            <div className="mt-6 border-t border-line pt-4 text-sm">
              <p className="label text-muted">Between sizes?</p>
              <p className="mt-2 text-ink-2">
                Go up for a relaxed fit, down for a close one. Or send us your measurements and we
                will tell you which size to take.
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
              <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
                <caption className="label mb-3 text-left text-muted">
                  Women — typical body measurements in centimetres, a starting point, not a promise
                </caption>
                <thead>
                  <tr className="border-y border-ink">
                    <th scope="col" className="label py-3 pr-4">Size</th>
                    <th scope="col" className="label py-3 pr-4">Bust</th>
                    <th scope="col" className="label py-3 pr-4">Waist</th>
                    <th scope="col" className="label py-3">Hip</th>
                  </tr>
                </thead>
                <tbody>
                  {womens.map((r) => (
                    <tr key={r.size} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-mono text-sm font-normal">{r.size}</th>
                      <td className="py-3 pr-4 font-mono">{r.bust}</td>
                      <td className="py-3 pr-4 font-mono">{r.waist}</td>
                      <td className="py-3 font-mono">{r.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <caption className="label mb-3 text-left text-muted">
                  Men and unisex tops — typical body measurements in centimetres
                </caption>
                <thead>
                  <tr className="border-y border-ink">
                    <th scope="col" className="label py-3 pr-4">Size</th>
                    <th scope="col" className="label py-3 pr-4">Chest</th>
                    <th scope="col" className="label py-3 pr-4">Waist</th>
                    <th scope="col" className="label py-3 pr-4">Shoulder</th>
                    <th scope="col" className="label py-3">Sleeve</th>
                  </tr>
                </thead>
                <tbody>
                  {tops.map((r) => (
                    <tr key={r.size} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-mono text-sm font-normal">{r.size}</th>
                      <td className="py-3 pr-4 font-mono">{r.chest}</td>
                      <td className="py-3 pr-4 font-mono">{r.waist}</td>
                      <td className="py-3 pr-4 font-mono">{r.shoulder}</td>
                      <td className="py-3 font-mono">{r.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
                <caption className="label mb-3 text-left text-muted">
                  Trousers — waist size in inches and the body it is cut for
                </caption>
                <thead>
                  <tr className="border-y border-ink">
                    <th scope="col" className="label py-3 pr-4">Waist</th>
                    <th scope="col" className="label py-3 pr-4">Waist (cm)</th>
                    <th scope="col" className="label py-3 pr-4">Hip</th>
                    <th scope="col" className="label py-3">Inseam</th>
                  </tr>
                </thead>
                <tbody>
                  {trousers.map((r) => (
                    <tr key={r.waistIn} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-mono text-sm font-normal">{r.waistIn}</th>
                      <td className="py-3 pr-4 font-mono">{r.waistCm}</td>
                      <td className="py-3 pr-4 font-mono">{r.hip}</td>
                      <td className="py-3 font-mono">{r.inseam}</td>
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
                    <span className="text-muted">Bust —</span> around the fullest part, tape level
                    under the arms.
                  </li>
                  <li>
                    <span className="text-muted">Chest —</span> around the fullest part, tape level
                    under the arms, arms down.
                  </li>
                  <li>
                    <span className="text-muted">Hip —</span> around the fullest part, about 20cm below
                    the waist.
                  </li>
                  <li>
                    <span className="text-muted">Waist —</span> where you actually wear your trousers,
                    not the narrowest point.
                  </li>
                  <li>
                    <span className="text-muted">Inseam —</span> from the crotch seam to the hem of a
                    trouser that already fits you.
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
