import Link from "next/link";
import { brand, hasAddress, hasEmail, hasTiktok, tiktokHandle, tiktokUrl, whatsappLink } from "@/lib/brand";
import { paystackConfigured } from "@/lib/paystack";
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
  const paymentsReady = paystackConfigured();
  return (
    <footer className="mt-24 border-t border-line bg-paper-2/60">
      <div className="shell grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-display text-[2rem] leading-none">{brand.name}</p>
          <p className="label mt-2 text-[0.625rem] text-muted">{brand.byline}</p>
          <p className="mt-4 max-w-[30ch] text-sm text-muted">{brand.tagline}</p>
          {hasAddress ? (
            <p className="mt-6 max-w-[34ch] text-sm text-ink-2">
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
            </p>
          ) : (
            <p className="mt-6 max-w-[30ch] text-sm text-ink-2">
              Online only · {brand.city}, {brand.country}. Delivered nationwide.
            </p>
          )}
        </div>

        <nav aria-label="Shop" className="md:col-span-2">
          <p className="label text-muted">Shop</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {shopLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Help" className="md:col-span-2">
          <p className="label text-muted">Help</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {helpLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="label text-muted">Talk to us</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={whatsappLink(`Hello ${brand.name}, I have a question.`)} className="link-underline" target="_blank" rel="noopener noreferrer">
                WhatsApp +{brand.whatsapp}
              </a>
            </li>
            {hasTiktok ? (
              <li>
                <a href={tiktokUrl} className="link-underline" target="_blank" rel="noopener noreferrer">
                  TikTok {tiktokHandle}
                </a>
              </li>
            ) : null}
            {hasEmail ? (
              <li>
                <a href={`mailto:${brand.email}`} className="link-underline">
                  {brand.email}
                </a>
              </li>
            ) : null}
          </ul>
          <Newsletter />
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-[0.625rem]">
            © {new Date().getFullYear()} {brand.nameFull} · Prices in Naira (NGN)
          </p>
          <p className="label text-[0.625rem]">
            {paymentsReady
              ? "Secured by Paystack · Visa · Mastercard · Verve · Transfer · USSD"
              : "Order on WhatsApp · delivery nationwide"}
          </p>
          <p className="label text-[0.625rem]">
            <Link href="/credits" className="hover:text-clay">
              Image credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
