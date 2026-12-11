import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { naira } from "@/lib/money";
import type { Product } from "@/lib/types";
import { GarmentPlate } from "@/components/garment-plate";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const soldOut = product.stock === 0;
  return (
    <article className="group">
      <Link href={`/product/${product.slug}`} className="block focus-visible:outline-offset-4">
        <div className="card-media aspect-[4/5]">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={`${product.name} — ${product.category.toLowerCase()} by ${brand.name}`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
              priority={priority}
              className="object-cover"
            />
          ) : (
            <GarmentPlate colours={product.colours} category={product.category} />
          )}
          {soldOut ? (
            <span className="label absolute left-0 top-0 bg-ink px-2 py-1 text-paper">Sold out</span>
          ) : product.compareAtPrice ? (
            <span className="label absolute left-0 top-0 bg-clay px-2 py-1 text-paper">
              −{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
            </span>
          ) : null}
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-3">
          <p className="label text-[0.625rem] text-muted">
            {product.category}
            <span className="hidden sm:inline"> · {product.audience}</span>
          </p>
          <p className="shrink-0 font-mono text-sm">{naira(product.price)}</p>
        </div>
        <h3 className="mt-1 min-h-[2.7em] text-[0.95rem] leading-snug group-hover:text-clay">
          {product.name}
        </h3>
      </Link>
    </article>
  );
}
