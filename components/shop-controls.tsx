"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "@/lib/types";

type Props = {
  counts: { category: string; count: number }[];
  audiences: { audience: string; count: number }[];
  total: number;
  activeCategory?: string;
  activeAudience?: string;
  activeSort?: string;
  query?: string;
};

export function ShopControls({
  counts,
  audiences,
  total,
  activeCategory,
  activeAudience,
  activeSort,
  query,
}: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const [term, setTerm] = useState(query ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (params.get("focus") === "search") inputRef.current?.focus();
  }, [params]);

  function buildHref(overrides: Record<string, string | undefined>) {
    const next = new URLSearchParams(params.toString());
    next.delete("focus");
    for (const [key, value] of Object.entries(overrides)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const qs = next.toString();
    return qs ? `/shop?${qs}` : "/shop";
  }

  return (
    <div className="mt-8 border-y border-line py-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <form action="/shop" method="get" role="search" className="flex w-full max-w-md items-end gap-3">
          {activeCategory ? <input type="hidden" name="category" value={activeCategory} /> : null}
          {activeAudience ? <input type="hidden" name="audience" value={activeAudience} /> : null}
          {activeSort ? <input type="hidden" name="sort" value={activeSort} /> : null}
          <div className="flex-1 border-b border-line focus-within:border-ink">
            <label htmlFor="shop-search" className="label sr-only">
              Search pieces
            </label>
            <input
              ref={inputRef}
              id="shop-search"
              name="q"
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search: wool, linen, shirt, trouser…"
              className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted/70"
            />
          </div>
          <button type="submit" className="label pb-2 text-ink transition-colors hover:text-clay">
            Search
          </button>
        </form>

        <div className="flex items-center justify-between gap-4">
          <p className="label text-muted" aria-live="polite">
            {total} {total === 1 ? "piece" : "pieces"}
          </p>
          <label className="flex items-center gap-2">
            <span className="label text-muted">Sort</span>
            <select
              value={activeSort ?? "newest"}
              onChange={(e) => router.push(buildHref({ sort: e.target.value === "newest" ? undefined : e.target.value }))}
              className="border border-line bg-paper py-2 pl-2 pr-7 font-mono text-xs"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="name">Name, A–Z</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="label mr-1 text-[0.5625rem] text-muted">Shop</span>
        <Link
          href={buildHref({ audience: undefined })}
          aria-current={!activeAudience ? "true" : undefined}
          className={`label border px-3 py-2 transition-colors ${
            !activeAudience ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
          }`}
        >
          Everyone
        </Link>
        {audiences.map(({ audience, count }) => {
          const active = activeAudience === audience;
          return (
            <Link
              key={audience}
              href={buildHref({ audience })}
              aria-current={active ? "true" : undefined}
              className={`label border px-3 py-2 transition-colors ${
                active ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
              }`}
            >
              {audience}
              <span className={active ? "text-paper/60" : "text-muted"}> · {count}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="label mr-1 text-[0.5625rem] text-muted">Type</span>
        <Link
          href={buildHref({ category: undefined })}
          aria-current={!activeCategory ? "true" : undefined}
          className={`label border px-3 py-2 transition-colors ${
            !activeCategory ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
          }`}
        >
          All
        </Link>
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          const count = counts.find((c) => c.category === category)?.count ?? 0;
          return (
            <Link
              key={category}
              href={buildHref({ category })}
              aria-current={active ? "true" : undefined}
              className={`label border px-3 py-2 transition-colors ${
                active ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
              }`}
            >
              {category}
              <span className={active ? "text-paper/60" : "text-muted"}> · {count}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
