import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { naira } from "@/lib/money";
import type { Product } from "@/lib/types";
import { GarmentPlate } from "@/components/garment-plate";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const soldOut = product.stock === 0;
  const onSale = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);

  return (
    <article className="group">
      <Link href={`/product/${product.slug}`} className="block focus-visible:outline-offset-4">
        <div className="media aspect-[4/5]">
          <div className="h-full w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
            {product.images[0] ? (
              <Image
                src={product.images[0]}
                alt={`${product.name} — ${product.category.toLowerCase()} by ${brand.name}`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 50vw"
                priority={priority}
                className="object-cover"
              />
            ) : (
              <GarmentPlate
                colours={product.colours}
                category={product.category}
                name={product.name}
              />
            )}
          </div>

          {soldOut ? (
            <span className="label absolute inset-x-0 bottom-0 bg-ink/90 py-2.5 text-center text-[0.5625rem] text-paper">
              Sold out
            </span>
          ) : null}
        </div>

        <div className="mt-3.5">
          <h3 className="display line-clamp-2 text-[1.0625rem] leading-tight transition-opacity duration-300 group-hover:opacity-70">
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <p className="hidden min-w-0 truncate text-[0.625rem] uppercase tracking-[0.16em] text-muted sm:block">
              {product.category} · {product.audience}
            </p>
            <p className="price shrink-0 text-[0.8125rem]">
              {onSale ? (
                <>
                  <span className="mr-1.5 text-muted line-through">{naira(product.compareAtPrice!)}</span>
                  {naira(product.price)}
                </>
              ) : (
                naira(product.price)
              )}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
