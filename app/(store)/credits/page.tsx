import type { Metadata } from "next";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Image credits",
  description: "Licences and authors for the placeholder photography used in this demo catalogue.",
  alternates: { canonical: "/credits" },
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", href: "/" }, { name: "Image credits", href: "/credits" }])} />
      <section className="shell py-14">
        <p className="label text-muted">Credits</p>
        <h1 className="mt-2 text-3xl md:text-4xl">Image credits</h1>
        <p className="mt-4 max-w-[62ch] text-muted">
          The photographs on this demo catalogue are openly licensed placeholders from Wikimedia
          Commons, included so the layout can be judged with real clothing in it. They are not the
          brand&apos;s own products. Replace them with your own photography before selling.
          Share-alike images below remain under their original licences.
        </p>
        <div className="mt-10 min-w-0 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-sm">
            <caption className="label mb-3 text-left text-muted">Photographs used on this site</caption>
            <thead>
              <tr className="border-y border-ink">
                <th scope="col" className="label py-3 pr-4 text-left">File</th>
                <th scope="col" className="label py-3 pr-4 text-left">Author</th>
                <th scope="col" className="label py-3 pr-4 text-left">Licence</th>
                <th scope="col" className="label py-3 text-right">Link</th>
              </tr>
            </thead>
            <tbody>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">African Fashion</th>
              <td className="py-3 pr-4 text-muted">Stellar Kiwanuka</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:African_Fashion.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">African Fashion in Uganda 01</th>
              <td className="py-3 pr-4 text-muted">Stellar Kiwanuka</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:African_Fashion_in_Uganda_01.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">African Fashion in Uganda 02</th>
              <td className="py-3 pr-4 text-muted">Stellar Kiwanuka</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:African_Fashion_in_Uganda_02.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">African Fashion in Uganda 03</th>
              <td className="py-3 pr-4 text-muted">Stellar Kiwanuka</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:African_Fashion_in_Uganda_03.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">African Fashion in Uganda 04</th>
              <td className="py-3 pr-4 text-muted">Stellar Kiwanuka</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:African_Fashion_in_Uganda_04.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">A young African lady displaying the Aso- Ofi</th>
              <td className="py-3 pr-4 text-muted">Corphs</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:A_young_African_lady_displaying_the_Aso-_Ofi.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">South African dress by Noxolo Dyobiso</th>
              <td className="py-3 pr-4 text-muted">Ethan Doyle White</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:South_African_dress_by_Noxolo_Dyobiso.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">Kitenge dress</th>
              <td className="py-3 pr-4 text-muted">Wanjirakinyua</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:Kitenge_dress.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">Miss saHHara, Northern Nigerian Bride</th>
              <td className="py-3 pr-4 text-muted">Misssahhara</td>
              <td className="py-3 pr-4 font-mono text-xs">CC0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:Miss_saHHara,_Northern_Nigerian_Bride.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">African street fashion 1</th>
              <td className="py-3 pr-4 text-muted">Cyprian Onwueme</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:African_street_fashion_1.jpg" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">Stack of Adire, a local fabric from Abeokuta</th>
              <td className="py-3 pr-4 text-muted">Olaniyan Olushola</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:Stack_of_Adire_,_a_local_Fabric_from_Abeoukuta.JPG" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-3 pr-4 text-left font-normal">Kitengi dress on display in a shop</th>
              <td className="py-3 pr-4 text-muted">Faintsmoke</td>
              <td className="py-3 pr-4 font-mono text-xs">CC BY-SA 4.0</td>
              <td className="py-3 text-right">
                <a href="https://commons.wikimedia.org/wiki/File:Kitengi_dress_on_display_in_a_shop.JPG" className="link-underline" target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
