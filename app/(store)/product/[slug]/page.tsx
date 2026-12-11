import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducts, getProductBySlug, relatedProducts } from "@/lib/products";
import { Gallery } from "@/components/gallery";
import { AddToBag } from "@/components/add-to-bag";
import { ProductCard } from "@/components/product-card";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs, productLd } from "@/lib/jsonld";
import { naira } from "@/lib/money";
import { brand } from "@/lib/brand";

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Piece not found" };
  const image = product.images[0];
  return {
    title: product.name,
    description: `${product.summary} ${naira(product.price)}. ${product.category} by ${brand.nameFull}, delivered nationwide in Nigeria.`,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} — ${naira(product.price)}`,
      description: product.summary,
      type: "website",
      images: image ? [{ url: image, width: 1200, height: 1500, alt: product.name }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const all = await getProducts();
  const related = relatedProducts(all, product, 4);

  return (
    <>
      <JsonLd data={productLd(product)} />
      <JsonLd
        data={breadcrumbs([
          { name: "Home", href: "/" },
          { name: "Shop", href: "/shop" },
          { name: product.name, href: `/product/${product.slug}` },
        ])}
      />

      <div className="shell">
        <nav aria-label="Breadcrumb" className="label flex flex-wrap items-center gap-2 pt-6 text-muted">
          <Link href="/" className="hover:text-clay">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" className="hover:text-clay">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-clay">
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 pb-16 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <Gallery images={product.images} name={product.name} colours={product.colours} category={product.category} />
          </div>

          <div className="md:col-span-5">
            <div className="md:sticky md:top-24">
              <p className="label text-clay">
                {product.category} · {product.audience}
              </p>
              <h1 className="mt-2 text-3xl">{product.name}</h1>
              <p className="mt-3 max-w-[38ch] text-ink-2">{product.summary}</p>

              <div className="mt-6">
                <AddToBag product={product} />
              </div>

              <div className="mt-8 divide-y divide-line border-y border-line">
                <details className="group py-4" open>
                  <summary className="label flex cursor-pointer list-none items-center justify-between">
                    The piece
                    <span aria-hidden="true" className="text-base transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-3 space-y-4 text-sm text-ink-2">
                    <p>{product.description}</p>
                    {product.colours.length ? (
                      <p>
                        <span className="text-muted">Colours: </span>
                        {product.colours.join(", ")}
                      </p>
                    ) : null}
                  </div>
                </details>

                <details className="group py-4">
                  <summary className="label flex cursor-pointer list-none items-center justify-between">
                    Fabric &amp; care
                    <span aria-hidden="true" className="text-base transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <ul className="mt-3 space-y-2 text-sm text-ink-2">
                    {product.details.map((d) => (
                      <li key={d} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-clay" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </details>

                <details className="group py-4">
                  <summary className="label flex cursor-pointer list-none items-center justify-between">
                    Sizing
                    <span aria-hidden="true" className="text-base transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-3 space-y-2 text-sm text-ink-2">
                    <p>Available: {product.sizes.join(" · ")}</p>
                    <Link href="/size-guide" className="link-underline">
                      How sizing works →
                    </Link>
                  </div>
                </details>

                <details className="group py-4">
                  <summary className="label flex cursor-pointer list-none items-center justify-between">
                    Delivery &amp; returns
                    <span aria-hidden="true" className="text-base transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div className="mt-3 space-y-2 text-sm text-ink-2">
                    <p>Lagos and close by: 1–2 working days, ₦2,500–₦3,000. Outside Lagos by waybill: 2–4 working days, ₦3,500–₦4,000.</p>
                    <p>
                      We refund or replace a piece only when it is unavailable or the mistake is ours.
                    </p>
                    <Link href="/delivery-returns" className="link-underline">
                      Read the full policy →
                    </Link>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="shell border-t border-line py-16">
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-2xl">Wear it with</h2>
          <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="label link-underline">
            More {product.category.toLowerCase()} →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="shell pb-16">
        <div className="relative overflow-hidden bg-moss text-paper">
          <div className="grid items-center gap-0 md:grid-cols-2">
            <div className="flex aspect-[4/3] items-end border-b border-paper/20 p-6 md:aspect-[16/11] md:border-b-0 md:border-r md:p-8">
              <p className="font-display text-[3.5rem] leading-none text-paper/20 md:text-[5rem]" aria-hidden="true">
                {brand.name}
              </p>
            </div>
            <div className="px-6 py-10 sm:px-10">
              <p className="label text-paper/60">Made in small runs</p>
              <h2 className="mt-3 font-display text-2xl">The same cloth rarely comes twice.</h2>
              <p className="mt-3 max-w-[40ch] text-sm text-paper/80">
                When a run sells out we do not reorder the cloth. If you want a piece, take the size
                now — or ask us whether it can be made again.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
