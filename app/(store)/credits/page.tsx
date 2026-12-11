import type { Metadata } from "next";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs } from "@/lib/jsonld";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Credits",
  description: "Typefaces and photography licences used on this site.",
  alternates: { canonical: "/credits" },
  robots: { index: false, follow: true },
};

const typefaces = [
  { name: "Fraunces", role: "Display", licence: "SIL Open Font License 1.1", href: "https://fonts.google.com/specimen/Fraunces" },
  { name: "Inter Tight", role: "Text", licence: "SIL Open Font License 1.1", href: "https://fonts.google.com/specimen/Inter+Tight" },
  { name: "IBM Plex Mono", role: "Prices and figures", licence: "SIL Open Font License 1.1", href: "https://fonts.google.com/specimen/IBM+Plex+Mono" },
];

export default function CreditsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", href: "/" }, { name: "Credits", href: "/credits" }])} />
      <section className="shell py-14">
        <p className="label text-muted">Credits</p>
        <h1 className="mt-2 text-3xl md:text-4xl">Credits</h1>
        <p className="mt-4 max-w-[62ch] text-muted">
          No stock photography is used on this site. Each piece shows its own colourway until{" "}
          {brand.name} uploads a photograph of it, so nothing on the catalogue is someone else&apos;s
          garment.
        </p>

        <div className="mt-10 min-w-0 overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-sm">
            <caption className="label mb-3 text-left text-muted">Typefaces</caption>
            <thead>
              <tr className="border-y border-ink">
                <th scope="col" className="label py-3 pr-4 text-left">Typeface</th>
                <th scope="col" className="label py-3 pr-4 text-left">Used for</th>
                <th scope="col" className="label py-3 pr-4 text-left">Licence</th>
                <th scope="col" className="label py-3 text-right">Source</th>
              </tr>
            </thead>
            <tbody>
              {typefaces.map((t) => (
                <tr key={t.name} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 text-left font-normal">{t.name}</th>
                  <td className="py-3 pr-4 text-muted">{t.role}</td>
                  <td className="py-3 pr-4 font-mono text-xs">{t.licence}</td>
                  <td className="py-3 text-right">
                    <a href={t.href} className="link-underline" target="_blank" rel="noopener noreferrer">
                      Google Fonts
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
