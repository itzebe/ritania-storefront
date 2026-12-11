"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AUDIENCES, CATEGORIES, type Order, type Product } from "@/lib/types";
import { naira } from "@/lib/money";
import { GarmentPlate } from "@/components/garment-plate";
import { brand } from "@/lib/brand";
import { slugify } from "@/lib/slug";

type Draft = {
  id?: string;
  name: string;
  slug: string;
  category: string;
  audience: string;
  price: string;
  compareAtPrice: string;
  summary: string;
  description: string;
  details: string;
  sizes: string;
  colours: string;
  stock: string;
  featured: boolean;
  images: string[];
};

const emptyDraft: Draft = {
  name: "",
  slug: "",
  category: "Trousers",
  audience: "Unisex",
  price: "",
  compareAtPrice: "",
  summary: "",
  description: "",
  details: "",
  sizes: "XS, S, M, L, XL",
  colours: "",
  stock: "",
  featured: false,
  images: [],
};

function toDraft(p: Product): Draft {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: p.category,
    audience: p.audience,
    price: String(p.price),
    compareAtPrice: p.compareAtPrice ? String(p.compareAtPrice) : "",
    summary: p.summary,
    description: p.description,
    details: p.details.join("\n"),
    sizes: p.sizes.join(", "),
    colours: p.colours.join(", "),
    stock: p.stock === null ? "" : String(p.stock),
    featured: Boolean(p.featured),
    images: p.images,
  };
}

async function compress(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const max = 1600;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/webp", 0.82);
}

export function AdminApp({ writable }: { writable: boolean }) {
  const [tab, setTab] = useState<"pieces" | "orders">("pieces");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/products", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { products?: Product[] }) => {
        if (cancelled) return;
        setProducts(data.products ?? []);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const load = useCallback(async () => {
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (tab !== "orders") return;
    fetch("/api/orders", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { orders?: Order[] }) => setOrders(d.orders ?? []))
      .catch(() => setOrders([]));
  }, [tab]);

  function startNew() {
    setDraft({ ...emptyDraft });
    setErrors({});
    setNotice("");
  }

  function startEdit(product: Product) {
    setDraft(toDraft(product));
    setErrors({});
    setNotice("");
  }

  async function upload(files: FileList | null) {
    if (!files?.length || !draft) return;
    setNotice("Compressing and uploading photos…");
    const uploaded: string[] = [];
    for (const file of Array.from(files).slice(0, 6)) {
      try {
        const data = await compress(file);
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data, name: draft.slug || draft.name || "piece" }),
        });
        const body = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !body.url) throw new Error(body.error ?? "Upload failed");
        uploaded.push(body.url);
      } catch (err) {
        setNotice(err instanceof Error ? err.message : "Upload failed");
      }
    }
    setDraft((d) => (d ? { ...d, images: [...d.images, ...uploaded] } : d));
    setNotice(uploaded.length ? `${uploaded.length} photo${uploaded.length > 1 ? "s" : ""} added.` : "");
  }

  async function save() {
    if (!draft) return;
    setBusy(true);
    setErrors({});
    const payload = {
      ...draft,
      slug: draft.slug || slugify(draft.name),
      details: draft.details.split("\n").map((s) => s.trim()).filter(Boolean),
      sizes: draft.sizes.split(",").map((s) => s.trim()).filter(Boolean),
      colours: draft.colours.split(",").map((s) => s.trim()).filter(Boolean),
      stock: draft.stock === "" ? null : Number(draft.stock),
      compareAtPrice: draft.compareAtPrice || undefined,
    };
    const res = await fetch("/api/products", {
      method: draft.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await res.json().catch(() => ({}))) as {
      error?: string;
      fields?: Record<string, string>;
    };
    if (!res.ok) {
      setErrors(body.fields ?? {});
      setNotice(body.error ?? "Could not save.");
      setBusy(false);
      return;
    }
    setNotice("Saved. The shop updates in about a minute.");
    setDraft(null);
    setBusy(false);
    await load();
  }

  async function remove(product: Product) {
    setBusy(true);
    const res = await fetch(`/api/products?id=${encodeURIComponent(product.id)}`, { method: "DELETE" });
    if (res.ok) {
      setNotice(`${product.name} removed.`);
      await load();
    } else {
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setNotice(body.error ?? "Could not delete.");
    }
    setBusy(false);
  }

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.reload();
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-paper-2/60">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <Link href="/" className="font-display text-[1.5rem] leading-none">
              {brand.name}
            </Link>
            <span className="label text-muted">Product manager</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="label text-muted hover:text-clay">
              View shop
            </Link>
            <button onClick={signOut} className="label text-muted hover:text-clay">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="shell py-8">
        {!writable ? (
          <div className="mb-6 border-l-2 border-clay bg-clay/5 px-4 py-3 text-sm text-clay-deep">
            Read-only mode: add <code className="font-mono">GITHUB_TOKEN</code> and{" "}
            <code className="font-mono">GITHUB_REPO</code> in Vercel so changes can be saved to the
            repository.
          </div>
        ) : null}

        {notice ? (
          <p role="status" className="mb-6 border-l-2 border-moss bg-moss/5 px-4 py-3 text-sm">
            {notice}
          </p>
        ) : null}

        {draft ? (
          <form
            className="mx-auto max-w-3xl"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <div className="flex items-center justify-between">
              <h1 className="text-2xl">{draft.id ? "Edit piece" : "New piece"}</h1>
              <button type="button" onClick={() => setDraft(null)} className="label btn-quiet text-muted">
                Cancel
              </button>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="label text-muted">Name</span>
                <input
                  className="field"
                  value={draft.name}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      name: e.target.value,
                      slug: draft.id ? draft.slug : slugify(e.target.value),
                    })
                  }
                  placeholder="Ìtàn Print Maxi Dress"
                  required
                />
                {errors.name ? <span className="text-xs text-clay-deep">{errors.name}</span> : null}
              </label>

              <label className="block">
                <span className="label text-muted">Price (₦)</span>
                <input
                  className="field"
                  inputMode="numeric"
                  value={draft.price}
                  onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                  placeholder="68000"
                  required
                />
                {errors.price ? <span className="text-xs text-clay-deep">{errors.price}</span> : null}
              </label>

              <label className="block">
                <span className="label text-muted">Was price (optional)</span>
                <input
                  className="field"
                  inputMode="numeric"
                  value={draft.compareAtPrice}
                  onChange={(e) => setDraft({ ...draft, compareAtPrice: e.target.value })}
                  placeholder="82000"
                />
              </label>

              <label className="block">
                <span className="label text-muted">Category</span>
                <select
                  className="field"
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="label text-muted">Cut for</span>
                <select
                  className="field"
                  value={draft.audience}
                  onChange={(e) => setDraft({ ...draft, audience: e.target.value })}
                >
                  {AUDIENCES.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="label text-muted">Stock (blank = made to order)</span>
                <input
                  className="field"
                  inputMode="numeric"
                  value={draft.stock}
                  onChange={(e) => setDraft({ ...draft, stock: e.target.value })}
                  placeholder="6"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="label text-muted">One-line summary</span>
                <input
                  className="field"
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  placeholder="A floor-length column in hand-printed cotton."
                />
                {errors.summary ? <span className="text-xs text-clay-deep">{errors.summary}</span> : null}
              </label>

              <label className="block sm:col-span-2">
                <span className="label text-muted">Description</span>
                <textarea
                  className="field min-h-32 resize-y"
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  placeholder="Fabric, fit, styling, occasion. This text is what Google and AI assistants read."
                />
                {errors.description ? (
                  <span className="text-xs text-clay-deep">{errors.description}</span>
                ) : null}
              </label>

              <label className="block">
                <span className="label text-muted">Sizes (comma separated)</span>
                <input
                  className="field"
                  value={draft.sizes}
                  onChange={(e) => setDraft({ ...draft, sizes: e.target.value })}
                  placeholder="XS, S, M, L, XL"
                />
              </label>

              <label className="block">
                <span className="label text-muted">Colours (comma separated)</span>
                <input
                  className="field"
                  value={draft.colours}
                  onChange={(e) => setDraft({ ...draft, colours: e.target.value })}
                  placeholder="Indigo, Clay"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="label text-muted">Details — one per line</span>
                <textarea
                  className="field min-h-24 resize-y"
                  value={draft.details}
                  onChange={(e) => setDraft({ ...draft, details: e.target.value })}
                  placeholder={"100% cotton, hand-printed Adire\nFully lined bodice\nDry clean only"}
                />
              </label>

              <div className="sm:col-span-2">
                <p className="label text-muted">Photos</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {draft.images.map((src, i) => (
                    <div key={src} className="w-24">
                      <div className="relative h-32 w-24 border border-line bg-paper-2">
                        <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                        {i === 0 ? (
                          <span className="label absolute left-0 top-0 bg-ink px-1 py-0.5 text-[0.5rem] text-paper">
                            Cover
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-1 flex justify-between">
                        <button
                          type="button"
                          className="label text-[0.5625rem] text-muted hover:text-ink disabled:opacity-30"
                          disabled={i === 0}
                          onClick={() => {
                            const next = [...draft.images];
                            [next[i - 1], next[i]] = [next[i], next[i - 1]];
                            setDraft({ ...draft, images: next });
                          }}
                          aria-label="Move photo earlier"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          className="label text-[0.5625rem] text-muted hover:text-clay"
                          onClick={() => setDraft({ ...draft, images: draft.images.filter((s) => s !== src) })}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  <label className="flex h-32 w-24 cursor-pointer flex-col items-center justify-center border border-dashed border-line text-center hover:border-ink">
                    <span className="label text-[0.5625rem] text-muted">Add photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      onChange={(e) => upload(e.target.files)}
                    />
                  </label>
                </div>
                {errors.images ? <span className="text-xs text-clay-deep">{errors.images}</span> : null}
                <p className="mt-2 text-xs text-muted">
                  Photos are resized to 1600px and converted to WebP in your browser before upload.
                </p>
              </div>

              <label className="flex items-center gap-3 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
                  className="h-4 w-4 accent-ink"
                />
                <span className="text-sm">Feature on the home page</span>
              </label>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <button type="submit" disabled={busy} className="btn btn-solid">
                {busy ? "Saving…" : draft.id ? "Save changes" : "Publish piece"}
              </button>
              <button type="button" onClick={() => setDraft(null)} className="btn btn-line">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl">Your shop</h1>
                <p className="mt-1 text-sm text-muted">
                  {products.length} {products.length === 1 ? "piece" : "pieces"} live
                </p>
              </div>
              <button onClick={startNew} className="btn btn-solid">
                Add a piece
              </button>
            </div>

            <div className="mt-6 flex gap-6 border-b border-line">
              {(["pieces", "orders"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`label pb-3 ${
                    tab === t ? "border-b-2 border-ink text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {t === "pieces" ? "Pieces" : "Orders"}
                </button>
              ))}
            </div>

            {tab === "pieces" ? (
              loading ? (
                <p className="py-10 text-sm text-muted">Loading pieces…</p>
              ) : products.length === 0 ? (
                <div className="border border-line bg-paper-2/40 px-6 py-14 text-center">
                  <h2 className="text-xl">No pieces yet.</h2>
                  <p className="mt-2 text-sm text-muted">Add your first piece and it appears on the shop.</p>
                  <button onClick={startNew} className="btn btn-solid mt-5">
                    Add a piece
                  </button>
                </div>
              ) : (
                <ul className="mt-2 divide-y divide-line border-b border-line">
                  {products.map((p) => (
                    <li key={p.id} className="flex flex-wrap items-center gap-4 py-4">
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-paper-2">
                        {p.images[0] ? (
                          <Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover" />
                        ) : (
                          <GarmentPlate
                            colours={p.colours}
                            category={p.category}
                            name={p.name}
                            variant="thumb"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.95rem]">{p.name}</p>
                        <p className="label mt-1 text-muted">
                          {p.category} · {naira(p.price)} ·{" "}
                          {p.stock === null
                            ? "Made to order"
                            : p.stock === 0
                              ? "Sold out"
                              : `${p.stock} in stock`}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Link href={`/product/${p.slug}`} className="label text-muted hover:text-clay">
                          View
                        </Link>
                        <button onClick={() => startEdit(p)} className="label hover:text-clay">
                          Edit
                        </button>
                        <DeleteButton name={p.name} disabled={busy} onConfirm={() => remove(p)} />
                      </div>
                    </li>
                  ))}
                </ul>
              )
            ) : (
              <div className="mt-6">
                {orders.length === 0 ? (
                  <p className="py-10 text-sm text-muted">No paid orders yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[44rem] border-collapse text-sm">
                      <thead>
                        <tr className="border-y border-ink text-left">
                          <th className="label py-3 pr-4">Reference</th>
                          <th className="label py-3 pr-4">Customer</th>
                          <th className="label py-3 pr-4">Items</th>
                          <th className="label py-3 pr-4">Zone</th>
                          <th className="label py-3 pr-4 text-right">Total</th>
                          <th className="label py-3">Paid</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((o) => (
                          <tr key={o.reference} className="border-b border-line align-top">
                            <td className="py-3 pr-4 font-mono text-xs">{o.reference}</td>
                            <td className="py-3 pr-4">
                              {o.customer.name}
                              <span className="block text-xs text-muted">{o.customer.phone}</span>
                            </td>
                            <td className="py-3 pr-4 text-xs">
                              {o.items.map((i) => (
                                <span key={`${i.productId}-${i.size}`} className="block">
                                  {i.name} · {i.size} ×{i.qty}
                                </span>
                              ))}
                            </td>
                            <td className="py-3 pr-4 text-xs text-muted">{o.deliveryZone}</td>
                            <td className="py-3 pr-4 text-right font-mono">{naira(o.total)}</td>
                            <td className="py-3 text-xs text-muted">
                              {new Date(o.paidAt).toLocaleDateString("en-NG")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function DeleteButton({
  name,
  disabled,
  onConfirm,
}: {
  name: string;
  disabled: boolean;
  onConfirm: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  if (!confirming) {
    return (
      <button onClick={() => setConfirming(true)} className="label text-muted hover:text-clay">
        Delete
      </button>
    );
  }
  return (
    <span className="flex items-center gap-2">
      <span className="label text-clay-deep">Remove {name}?</span>
      <button onClick={onConfirm} disabled={disabled} className="label text-clay-deep underline">
        Yes
      </button>
      <button onClick={() => setConfirming(false)} className="label text-muted">
        No
      </button>
    </span>
  );
}
