"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand, nav } from "@/lib/brand";
import { useCart } from "./cart-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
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
      <div className="bg-ink text-paper">
        <div className="shell flex h-9 items-center justify-center gap-3 text-center">
          <p className="label whitespace-nowrap text-[0.625rem] text-paper/80">
            <span className="sm:hidden">Free Lagos delivery over ₦150k</span>
            <span className="hidden sm:inline">Free Lagos delivery over ₦150,000</span>
            <span className="hidden md:inline"> · Nationwide in 1–5 days · Card, transfer or USSD</span>
            <span className="hidden sm:inline md:hidden"> · Nationwide 1–5 days</span>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          scrolled ? "border-line bg-paper/95 backdrop-blur-sm" : "border-transparent bg-paper"
        }`}
      >
        <div className="shell flex h-[4.25rem] items-center justify-between gap-6">
          <Link href="/" className="group flex items-baseline gap-2.5" aria-label={`${brand.nameFull} home`}>
            <span className="font-display text-[1.5rem] leading-none tracking-[0.01em] sm:text-[1.7rem]">
              {brand.name}
            </span>
            <span className="label hidden text-[0.5625rem] text-muted transition-colors group-hover:text-clay sm:inline">
              {brand.byline}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`label pb-1 transition-colors hover:text-clay ${
                    active ? "border-b border-ink text-ink" : "text-ink-2"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-5">
            <Link href="/shop?focus=search" className="label hidden text-ink-2 transition-colors hover:text-clay sm:block">
              Search
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="label flex items-center gap-2 transition-colors hover:text-clay"
              aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
            >
              Bag
              <span className="inline-flex h-5 min-w-5 items-center justify-center border border-ink px-1 font-mono text-[0.625rem]">
                {count}
              </span>
            </button>
            <button
              onClick={() => setMenu(true)}
              className="label md:hidden"
              aria-label="Open menu"
              aria-expanded={menu}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[80] bg-paper transition-opacity duration-200 md:hidden ${
          menu ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menu}
      >
        <div className="shell flex h-[4.25rem] items-center justify-between border-b border-line">
          <span className="font-display text-[1.7rem] leading-none">{brand.name}</span>
          <button onClick={() => setMenu(false)} className="label" aria-label="Close menu">
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="shell flex flex-col pt-8">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenu(false)}
              className="flex items-baseline justify-between border-b border-line py-5 font-display text-[2rem] leading-none"
            >
              {item.label}
              <span className="label text-muted">0{i + 1}</span>
            </Link>
          ))}
          <a
            href={`https://wa.me/${brand.whatsapp}`}
            className="flex items-baseline justify-between border-b border-line py-5 font-display text-[2rem] leading-none"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
            <span className="label text-muted">0{nav.length + 1}</span>
          </a>
        </nav>
        <div className="shell mt-10 space-y-2">
          <p className="label text-muted">{brand.hours}</p>
          <p className="text-sm text-muted">
            {brand.address.street}, {brand.address.locality}, {brand.address.region}
          </p>
        </div>
      </div>
    </>
  );
}
