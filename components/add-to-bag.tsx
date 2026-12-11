"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { naira } from "@/lib/money";
import { brand, whatsappLink } from "@/lib/brand";
import { useCart } from "./cart-provider";

export function AddToBag({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const soldOut = product.stock === 0;
  const maxQty = product.stock && product.stock > 0 ? Math.min(product.stock, 10) : 10;

  function onAdd() {
    if (!size) {
      setError("Choose a size first.");
      return;
    }
    setError("");
    add({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      category: product.category,
      colours: product.colours,
      size,
      qty,
    });
  }

  return (
    <div>
      <div className="flex items-baseline gap-3">
        <p className="font-display text-2xl">{naira(product.price)}</p>
        {product.compareAtPrice ? (
          <p className="font-mono text-sm text-muted line-through">{naira(product.compareAtPrice)}</p>
        ) : null}
      </div>
      <p className="mt-1 text-sm text-muted">
        {soldOut
          ? "Sold out in this run."
          : product.stock === null
            ? "Made to order — 7 to 10 days."
            : `In stock · ${product.stock} left in this run`}
      </p>

      {product.sizes.length > 1 ? (
        <fieldset className="mt-7">
          <legend className="label flex w-full items-baseline justify-between text-muted">
            <span>Size</span>
            <a href="/size-guide" className="link-underline normal-case tracking-normal">
              Size guide
            </a>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => {
              const selected = size === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSize(s);
                    setError("");
                  }}
                  aria-pressed={selected}
                  disabled={soldOut}
                  className={`price min-h-11 min-w-11 border px-3 text-sm transition-colors ${
                    selected ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
                  } disabled:opacity-40`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </fieldset>
      ) : (
        <p className="label mt-7 text-muted">One size</p>
      )}

      <div className="mt-6 flex items-stretch gap-3">
        <div className="flex items-center border border-line">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-11 w-11 text-lg hover:bg-paper-2"
            aria-label="Reduce quantity"
            disabled={soldOut}
          >
            −
          </button>
          <span className="price w-8 text-center text-sm">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
            className="h-11 w-11 text-lg hover:bg-paper-2"
            aria-label="Increase quantity"
            disabled={soldOut}
          >
            +
          </button>
        </div>
        <button onClick={onAdd} disabled={soldOut} className="btn btn-solid flex-1">
          {soldOut ? "Sold out" : "Add to bag"}
        </button>
      </div>
      <p className="mt-2 min-h-5 text-sm text-clay" role="alert">
        {error}
      </p>

      <a
        href={whatsappLink(
          `Hello ${brand.name}, I am interested in ${product.name} (${naira(product.price)})` +
            (size ? `, size ${size}.` : "."),
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-line mt-1 w-full"
      >
        Ask about this piece on WhatsApp
      </a>

      <dl className="mt-8 space-y-3 border-t border-line pt-5 text-sm">
        <div className="flex justify-between gap-6">
          <dt className="text-muted">Delivery</dt>
          <dd className="text-right">Lagos 1–2 days · waybill 2–4</dd>
        </div>
        <div className="flex justify-between gap-6">
          <dt className="text-muted">Returns</dt>
          <dd className="text-right">Only if it is unavailable or our mistake</dd>
        </div>
        <div className="flex justify-between gap-6">
          <dt className="text-muted">Payment</dt>
          <dd className="text-right">Card · Transfer · USSD</dd>
        </div>
      </dl>
    </div>
  );
}
