"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "./cart-provider";
import { naira } from "@/lib/money";
import { deliveryZones, findZone, FREE_DELIVERY_THRESHOLD } from "@/lib/shipping";
import { brand, whatsappLink } from "@/lib/brand";

export function CartView({ paymentsReady }: { paymentsReady: boolean }) {
  const { lines, subtotal, setQty, remove, count } = useCart();
  const [zoneId, setZoneId] = useState("lagos-mainland");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "Lagos",
    note: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const zone = findZone(zoneId) ?? deliveryZones[1];
  const freeDelivery = zone.id.startsWith("lagos") && subtotal >= FREE_DELIVERY_THRESHOLD;
  const delivery = lines.length === 0 ? 0 : freeDelivery ? 0 : zone.fee;
  const total = subtotal + delivery;

  const summaryText = useMemo(
    () =>
      `Hello ${brand.name}, I would like to order:\n` +
      lines.map((l) => `• ${l.name} (size ${l.size}) x${l.qty} — ${naira(l.price * l.qty)}`).join("\n") +
      `\nSubtotal: ${naira(subtotal)}` +
      `\nDelivery (${zone.label}): ${delivery === 0 ? "Free" : naira(delivery)}` +
      `\nTotal: ${naira(total)}`,
    [lines, subtotal, delivery, total, zone.label],
  );

  async function pay() {
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((l) => ({ id: l.id, size: l.size, qty: l.qty })),
          customer: form,
          zone: zoneId,
        }),
      });
      const data = (await res.json()) as { authorization_url?: string; error?: string };
      if (!res.ok || !data.authorization_url) {
        setError(data.error ?? "Payment could not start. Please try again.");
        setBusy(false);
        return;
      }
      window.location.href = data.authorization_url;
    } catch {
      setError("We could not reach the payment service. Check your connection and try again.");
      setBusy(false);
    }
  }

  if (lines.length === 0) {
    return (
      <section className="shell py-20">
        <div className="mx-auto max-w-xl text-center">
          <p className="label text-muted">Your bag</p>
          <h1 className="mt-3 text-3xl">Empty, for now.</h1>
          <p className="mt-3 text-muted">
            Pieces are cut in runs of twenty or fewer. When a size is gone, it is usually gone.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-solid">
              Browse the collection
            </Link>
            <a
              href={whatsappLink(`Hello ${brand.name}, I would like help choosing a piece.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="shell py-10 md:py-14">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="label text-muted">Checkout</p>
          <h1 className="mt-2 text-3xl">Your bag</h1>
        </div>
        <p className="label text-muted">
          {count} {count === 1 ? "piece" : "pieces"}
        </p>
      </div>

      <div className="mt-10 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <ul className="divide-y divide-line border-y border-line">
            {lines.map((line) => (
              <li key={`${line.id}-${line.size}`} className="flex gap-4 py-5 sm:gap-6">
                <Link href={`/product/${line.slug}`} className="card-media h-32 w-24 shrink-0 sm:h-40 sm:w-32">
                  {line.image ? (
                    <Image src={line.image} alt={line.name} fill sizes="128px" className="object-cover" />
                  ) : null}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={`/product/${line.slug}`} className="font-display text-lg leading-tight hover:text-clay">
                        {line.name}
                      </Link>
                      <p className="label mt-1.5 text-muted">Size {line.size}</p>
                    </div>
                    <p className="font-mono text-sm">{naira(line.price * line.qty)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="flex items-center border border-line">
                      <button
                        onClick={() => setQty(line.id, line.size, line.qty - 1)}
                        className="h-10 w-10 hover:bg-paper-2"
                        aria-label={`Reduce quantity of ${line.name}`}
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-mono text-sm">{line.qty}</span>
                      <button
                        onClick={() => setQty(line.id, line.size, line.qty + 1)}
                        className="h-10 w-10 hover:bg-paper-2"
                        aria-label={`Increase quantity of ${line.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button onClick={() => remove(line.id, line.size)} className="label btn-quiet text-muted">
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <h2 className="text-xl">Delivery details</h2>
            <p className="mt-1 text-sm text-muted">
              We deliver nationwide from {brand.city}. Pickup is free at the studio.
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="label text-muted">Full name</span>
                <input
                  className="field"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoComplete="name"
                  required
                />
              </label>
              <label className="block">
                <span className="label text-muted">Phone (WhatsApp)</span>
                <input
                  className="field"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="0803 000 0000"
                  required
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="label text-muted">Email</span>
                <input
                  className="field"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  autoComplete="email"
                  required
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="label text-muted">Delivery zone</span>
                <select
                  className="field"
                  value={zoneId}
                  onChange={(e) => setZoneId(e.target.value)}
                >
                  {deliveryZones.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.label} — {z.fee === 0 ? "Free" : naira(z.fee)} · {z.eta}
                    </option>
                  ))}
                </select>
              </label>
              {zone.id !== "pickup" ? (
                <>
                  <label className="block sm:col-span-2">
                    <span className="label text-muted">Street address</span>
                    <input
                      className="field"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      autoComplete="street-address"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="label text-muted">City / area</span>
                    <input
                      className="field"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      autoComplete="address-level2"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="label text-muted">State</span>
                    <input
                      className="field"
                      value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })}
                      autoComplete="address-level1"
                      required
                    />
                  </label>
                </>
              ) : null}
              <label className="block sm:col-span-2">
                <span className="label text-muted">Note for the studio (optional)</span>
                <input
                  className="field"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Gift wrap, delivery timing, alterations…"
                />
              </label>
            </div>
          </div>
        </div>

        <aside className="md:col-span-5">
          <div className="border border-line bg-paper-2/40 p-6 md:sticky md:top-24">
            <h2 className="label text-muted">Order summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-mono">{naira(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">
                  Delivery
                  <span className="block text-xs">{zone.label}</span>
                </dt>
                <dd className="font-mono">{delivery === 0 ? "Free" : naira(delivery)}</dd>
              </div>
              {freeDelivery ? (
                <p className="text-xs text-moss">Free Lagos delivery applied — order over ₦150,000.</p>
              ) : zone.id.startsWith("lagos") ? (
                <p className="text-xs text-muted">
                  Add {naira(Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal))} for free Lagos delivery.
                </p>
              ) : null}
              <div className="flex justify-between border-t border-line pt-3">
                <dt className="label">Total</dt>
                <dd className="font-display text-xl">{naira(total)}</dd>
              </div>
            </dl>

            {error ? (
              <p role="alert" className="mt-4 border-l-2 border-clay bg-clay/5 px-3 py-2 text-sm text-clay-deep">
                {error}
              </p>
            ) : null}

            {paymentsReady ? (
              <button onClick={pay} disabled={busy} className="btn btn-solid mt-5 w-full">
                {busy ? "Opening secure payment…" : `Pay ${naira(total)}`}
              </button>
            ) : (
              <div className="mt-5 border border-line bg-paper p-4">
                <p className="text-sm text-ink-2">
                  Card payment is being switched on. Order on WhatsApp now and we will send a secure
                  payment link the same day.
                </p>
              </div>
            )}

            <a
              href={whatsappLink(summaryText)}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn w-full ${paymentsReady ? "btn-line mt-3" : "btn-solid mt-3"}`}
            >
              Order on WhatsApp
            </a>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              Payments are processed by Paystack — card, bank transfer or USSD. {brand.nameFull} never
              sees or stores your card details.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
