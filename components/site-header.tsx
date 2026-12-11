"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { brand, nav, whatsappLink } from "@/lib/brand";
import { useCart } from "./cart-provider";

const ticker = [
  "Delivered nationwide from Lagos",
  "Lagos 1–2 working days · waybill 2–4",
  "Card, transfer or USSD",
  "Order on WhatsApp",
  "Short runs — when a cloth is gone, it is gone",
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      if (Math.abs(y - lastY.current) > 8) {
        setHidden(y > lastY.current && y > 220);
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <>
      <div className="overflow-hidden bg-ink text-paper/85">
        <div className="marquee py-2.5" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {ticker.map((line) => (
                <span key={line + copy} className="flex items-center whitespace-nowrap">
                  <span className="label px-8 text-[0.5625rem]">{line}</span>
                  <span className="h-1 w-1 rounded-full bg-paper/30" />
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="sr-only">
          Delivered nationwide from Lagos. Lagos 1–2 working days, waybill 2–4. Card, transfer or USSD.
        </p>
      </div>

      <header
        data-hidden={hidden}
        className={`site-head sticky top-0 z-50 ${
          solid ? "border-b border-line bg-paper/92 backdrop-blur-md" : "border-b border-transparent bg-paper"
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-8">
          <Link href="/" className="group flex flex-col justify-center" aria-label={`${brand.nameFull} home`}>
            <span className="display text-[1.6rem] leading-none tracking-[0.02em] transition-opacity group-hover:opacity-70 sm:text-[1.85rem]">
              {brand.name}
            </span>
            <span className="mt-1 text-[0.5rem] uppercase tracking-[0.3em] text-muted">
              {brand.byline}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`label link-line text-[0.625rem] transition-colors ${
                    active ? "text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-6">
            <Link
              href="/shop?focus=search"
              className="label link-line hidden text-[0.625rem] text-ink-2 transition-colors hover:text-ink sm:block"
            >
              Search
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="label link-line flex items-center gap-1.5 text-[0.625rem] transition-colors hover:text-ink"
              aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
            >
              Bag
              <span className="price text-[0.625rem] tabular-nums text-muted">({count})</span>
            </button>
            <button
              onClick={() => setMenu(true)}
              className="label text-[0.625rem] lg:hidden"
              aria-label="Open menu"
              aria-expanded={menu}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <div
        className={`fixed inset-0 z-[80] bg-paper transition-opacity duration-500 lg:hidden ${
          menu ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menu}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between border-b border-line">
          <span className="display text-[1.6rem] leading-none">{brand.name}</span>
          <button onClick={() => setMenu(false)} className="label" aria-label="Close menu">
            Close
          </button>
        </div>

        <nav aria-label="Mobile" className="shell flex flex-col pt-6">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenu(false)}
              className="group flex items-baseline justify-between border-b border-line py-6"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="display text-[2.2rem] leading-none transition-transform duration-500 group-hover:translate-x-1">
                {item.label}
              </span>
              <span className="label text-[0.5625rem] text-muted">0{i + 1}</span>
            </Link>
          ))}
          <a
            href={whatsappLink(`Hello ${brand.name}, I would like to order.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-baseline justify-between border-b border-line py-6"
          >
            <span className="display text-[2.2rem] leading-none">WhatsApp</span>
            <span className="label text-[0.5625rem] text-muted">0{nav.length + 1}</span>
          </a>
        </nav>

        <div className="shell mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
          <span>Online only · {brand.city}</span>
          <a href={`mailto:${brand.email}`} className="link-underline">
            {brand.email}
          </a>
          <a href={`https://wa.me/${brand.whatsapp}`} className="link-underline">
            +{brand.whatsapp}
          </a>
        </div>
      </div>
    </>
  );
}
