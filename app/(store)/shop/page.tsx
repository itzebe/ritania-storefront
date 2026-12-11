import type { Metadata } from "next";
import Link from "next/link";
import { getProducts, filterProducts, categoryCounts, audienceCounts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { ShopControls } from "@/components/shop-controls";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs, itemList } from "@/lib/jsonld";
import { brand, whatsappLink } from "@/lib/brand";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Shop all pieces",
  description:
    `The full ${brand.name} collection: trousers, shirts, two-piece sets and occasion pieces for women and men. Prices in Naira, delivered nationwide from Lagos.`,
  alternates: { canonical: "/shop" },
};

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = first(sp.q);
  const category = first(sp.category);
  const sort = first(sp.sort);
  const size = first(sp.size);
  const audience = first(sp.audience);

  const all = await getProducts();
  const list = filterProducts(all, { q, category, sort, size, audience });
  const counts = categoryCounts(all);
  const audiences = audienceCounts(all);

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", href: "/" }, { name: "Shop", href: "/shop" }])} />
      <JsonLd data={itemList(list)} />

      <section className="shell pt-10 md:pt-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-muted">The collection</p>
            <h1 className="mt-2 text-3xl md:text-4xl">
              {q
                ? `Results for “${q}”`
                : category
                  ? audience
                    ? `${category} for ${audience.toLowerCase()}`
                    : category
                  : audience === "Women"
                    ? "Women’s pieces"
                    : audience === "Men"
                      ? "Men’s pieces"
                      : audience === "Unisex"
                        ? "Unisex pieces"
                        : "All pieces"}
            </h1>
            <p className="mt-3 max-w-[52ch] text-muted">
              Every piece is listed with the sizes it comes in and what is left in stock. Trousers
              are sold by waist, everything else by size; ask us for the measurements of any piece.
            </p>
          </div>
          <Link href="/size-guide" className="label link-underline shrink-0">
            Size guide →
          </Link>
        </div>

        <ShopControls
          counts={counts}
          audiences={audiences}
          total={list.length}
          activeCategory={category}
          activeAudience={audience}
          activeSort={sort}
          query={q}
        />
      </section>

      <section className="shell pb-20 pt-10">
        {list.length === 0 ? (
          <div className="border border-line bg-paper-2/40 px-6 py-16 text-center">
            <h2 className="text-2xl">Nothing matches that yet.</h2>
            <p className="mx-auto mt-3 max-w-[42ch] text-muted">
              The collection is small. Try a broader search, or ask us on WhatsApp — we often have
              pieces that are not listed yet.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn btn-solid">
                See all pieces
              </Link>
              <a
                href={whatsappLink(`Hello ${brand.name}, I am looking for a specific piece.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
            {list.map((product, i) => (
              <ProductCard key={product.id} product={product} priority={i < 4} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
