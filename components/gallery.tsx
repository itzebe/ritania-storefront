"use client";

import Image from "next/image";
import { useState } from "react";
import { GarmentPlate } from "@/components/garment-plate";
import type { Category } from "@/lib/types";

export function Gallery({
  images,
  name,
  colours = [],
  category,
}: {
  images: string[];
  name: string;
  colours?: string[];
  category: Category;
}) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div>
      <div className="media aspect-[4/5]">
        {current ? (
          <Image
            key={current}
            src={current}
            alt={`${name} — view ${active + 1}`}
            fill
            priority
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover"
          />
        ) : (
          <GarmentPlate colours={colours} category={category} name={name} variant="hero" />
        )}
      </div>

      {images.length > 1 ? (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1" role="tablist" aria-label="Product images">
          {images.map((src, i) => (
            <button
              key={src}
              role="tab"
              aria-selected={i === active}
              aria-label={`Show image ${i + 1}`}
              onClick={() => setActive(i)}
              className={`relative h-20 w-16 shrink-0 border transition-colors ${
                i === active ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
