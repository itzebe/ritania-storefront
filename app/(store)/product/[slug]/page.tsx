import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducts, getProductBySlug, relatedProducts } from "@/lib/products";
import { Gallery } from "@/components/gallery";
import { AddToBag } from "@/components/add-to-bag";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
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
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 pt-7 text-[0.625rem] uppercase tracking-[0.16em] text-muted"
        >
          <Link href="/" className="link-line">
            Home
          </Link>
          <span aria-hidden="true" className="text-line">/</span>
          <Link href="/shop" className="link-line">
            Shop
          </Link>
          <span aria-hidden="true" className="text-line">/</span>
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="link-line"
          >
            {product.category}
          </Link>
          <span aria-hidden="true" className="text-line">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-10 pb-20 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-7">
            <Gallery images={product.images} name={product.name} colours={product.colours} category={product.category} />
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <div className="md:sticky md:top-28">
              <p className="eyebrow">
                {product.category} · {product.audience}
              </p>
              <h1 className="mt-3 text-3xl">{product.name}</h1>
              <p className="mt-4 max-w-[36ch] text-ink-2">{product.summary}</p>

              <div className="mt-8">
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

      <section className="shell border-t border-line pt-14 pb-20">
        <Reveal className="flex items-end justify-between gap-6">
          <h2 className="text-2xl">Wear it with</h2>
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="label link-line shrink-0 text-[0.625rem]"
          >
            More {product.category.toLowerCase()}
          </Link>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {related.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-moss text-paper">
        <div className="shell grid gap-10 py-16 md:grid-cols-12 md:items-center md:py-20">
          <div className="md:col-span-3">
            <p className="display text-[2.5rem] leading-none text-paper/25" aria-hidden="true">
              {brand.name}
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-5">
            <p className="eyebrow text-paper/55">Made in small runs</p>
            <h2 className="mt-3 text-2xl">The same cloth rarely comes twice.</h2>
            <p className="mt-4 max-w-[46ch] text-sm text-paper/75">
              When a run sells out we do not reorder the cloth. If you want a piece, take the size
              now — or ask us whether it can be made again.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
