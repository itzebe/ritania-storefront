import Link from "next/link";
import { brand, hasAddress, hasEmail, hasTiktok, tiktokHandle, tiktokUrl, whatsappLink } from "@/lib/brand";
import { Newsletter } from "./newsletter";

const shopLinks = [
  { href: "/shop", label: "All pieces" },
  { href: "/shop?category=Trousers", label: "Trousers" },
  { href: "/shop?category=Shirts", label: "Shirts" },
  { href: "/shop?category=Sets", label: "Two-piece sets" },
  { href: "/shop?category=Occasion", label: "Occasion" },
];

const helpLinks = [
  { href: "/size-guide", label: "Size guide" },
  { href: "/delivery-returns", label: "Delivery & returns" },
  { href: "/faq", label: "Questions" },
  { href: "/about", label: "The label" },
];

export function SiteFooter() {
  return (
    <footer className="mt-0">
      {/* Newsletter strip */}
      <div className="border-t border-line bg-paper-2/50">
        <div className="shell grid items-end gap-8 py-14 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <p className="eyebrow">New pieces, first</p>
            <p className="mt-3 max-w-[30ch] text-xl leading-snug">
              One email when a run lands. Nothing else.
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Newsletter />
          </div>
        </div>
      </div>

      {/* Dark footer */}
      <div className="bg-ink text-paper">
        <div className="shell grid grid-cols-2 gap-x-8 gap-y-12 py-16 md:grid-cols-12 md:py-20">
          <div className="col-span-2 md:col-span-5">
            <p className="display text-[2.4rem] leading-none">{brand.name}</p>
            <p className="mt-2 text-[0.5rem] uppercase tracking-[0.32em] text-paper/45">{brand.byline}</p>
            <p className="mt-6 max-w-[30ch] text-sm text-paper/65">{brand.tagline}</p>
            <p className="mt-6 max-w-[32ch] text-sm text-paper/65">
              {hasAddress
                ? `${brand.address.street} ${brand.address.locality}`
                : `Online only · ${brand.city}, ${brand.country}`}
            </p>
            <a
              href={whatsappLink(`Hello ${brand.name}, I have a question.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mt-6 inline-block text-sm text-paper"
            >
              WhatsApp us
            </a>
          </div>

          <nav aria-label="Shop" className="md:col-span-2 md:col-start-7">
            <p className="eyebrow text-paper/45">Shop</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/80">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-line">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help" className="md:col-span-2">
            <p className="eyebrow text-paper/45">Help</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/80">
              {helpLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-line">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-2">
            <p className="eyebrow text-paper/45">Reach us</p>
            <ul className="mt-5 space-y-3 text-sm text-paper/80">
              <li>
                <a href={whatsappLink("Hello")} target="_blank" rel="noopener noreferrer" className="link-line">
                  WhatsApp
                </a>
              </li>
              {hasEmail ? (
                <li>
                  <a href={`mailto:${brand.email}`} className="link-line break-all">
                    {brand.email}
                  </a>
                </li>
              ) : null}
              {hasTiktok ? (
                <li>
                  <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="link-line">
                    TikTok {tiktokHandle}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="border-t border-paper/12">
          <div className="shell flex flex-col gap-3 py-5 text-[0.625rem] uppercase tracking-[0.16em] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {brand.nameFull}
            </p>
            <p>Prices in Naira (NGN) · Delivered nationwide</p>
            <Link href="/credits" className="link-line">
              Credits
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
