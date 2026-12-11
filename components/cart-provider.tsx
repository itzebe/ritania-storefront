"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { naira } from "@/lib/money";
import { brand, whatsappLink } from "@/lib/brand";

export type Line = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image?: string;
  size: string;
  qty: number;
};

type CartValue = {
  lines: Line[];
  count: number;
  subtotal: number;
  add: (line: Line) => void;
  setQty: (id: string, size: string, qty: number) => void;
  remove: (id: string, size: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "asa.cart.v1";
const EMPTY: Line[] = [];

/**
 * The cart lives in localStorage, so it is kept in a tiny external store rather
 * than React state: reads stay consistent on the server (empty), on the client,
 * and across tabs.
 */
let cart: Line[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function readStorage(): Line[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed.filter((l) => l && typeof l.id === "string" && l.qty > 0);
  } catch {
    return EMPTY;
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  cart = readStorage();
  loaded = true;
}

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cart = readStorage();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Line[] {
  load();
  return cart;
}

function getServerSnapshot(): Line[] {
  return EMPTY;
}

function update(next: Line[] | ((current: Line[]) => Line[])) {
  const value = typeof next === "function" ? next(cart) : next;
  cart = value;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the cart still works for this session */
  }
  emit();
}

function keyOf(line: { id: string; size: string }) {
  return `${line.id}::${line.size}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [open, setOpen] = useState(false);

  const add = useCallback((incoming: Line) => {
    update((current) => {
      const found = current.find((l) => keyOf(l) === keyOf(incoming));
      if (found) {
        return current.map((l) =>
          keyOf(l) === keyOf(incoming) ? { ...l, qty: Math.min(99, l.qty + incoming.qty) } : l,
        );
      }
      return [...current, incoming];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((id: string, size: string, qty: number) => {
    update((current) =>
      qty <= 0
        ? current.filter((l) => keyOf(l) !== keyOf({ id, size }))
        : current.map((l) => (keyOf(l) === keyOf({ id, size }) ? { ...l, qty: Math.min(99, qty) } : l)),
    );
  }, []);

  const remove = useCallback((id: string, size: string) => {
    update((current) => current.filter((l) => keyOf(l) !== keyOf({ id, size })));
  }, []);

  const clear = useCallback(() => update([]), []);

  const value = useMemo<CartValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
    return { lines, count, subtotal, add, setQty, remove, clear, open, setOpen };
  }, [lines, add, setQty, remove, clear, open]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

function CartDrawer() {
  const { lines, count, subtotal, setQty, remove, open, setOpen } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <div
      className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[26rem] flex-col bg-paper shadow-[-20px_0_60px_rgba(22,18,14,0.18)] transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="label">
            Your bag <span className="text-muted">({count})</span>
          </p>
          <button ref={closeRef} onClick={() => setOpen(false)} className="label btn-quiet" aria-label="Close bag">
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-start justify-center gap-4 pb-16">
              <p className="font-display text-2xl">Nothing in the bag yet.</p>
              <p className="max-w-[30ch] text-muted">
                Pieces are made in small runs. When one sells out, it is usually gone.
              </p>
              <Link href="/shop" onClick={() => setOpen(false)} className="btn btn-line">
                Browse the collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {lines.map((line) => (
                <li key={keyOf(line)} className="flex gap-4 py-5">
                  <Link
                    href={`/product/${line.slug}`}
                    onClick={() => setOpen(false)}
                    className="card-media h-28 w-[5.5rem] shrink-0"
                  >
                    {line.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={line.image} alt="" className="h-full w-full object-cover" />
                    ) : null}
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        href={`/product/${line.slug}`}
                        onClick={() => setOpen(false)}
                        className="text-[0.95rem] leading-snug hover:text-clay"
                      >
                        {line.name}
                      </Link>
                      <span className="font-mono text-sm">{naira(line.price * line.qty)}</span>
                    </div>
                    <p className="label mt-1 text-muted">Size {line.size}</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-line">
                        <button
                          onClick={() => setQty(line.id, line.size, line.qty - 1)}
                          className="h-9 w-9 text-lg leading-none hover:bg-paper-2"
                          aria-label={`Reduce quantity of ${line.name}`}
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-mono text-sm">{line.qty}</span>
                        <button
                          onClick={() => setQty(line.id, line.size, line.qty + 1)}
                          className="h-9 w-9 text-lg leading-none hover:bg-paper-2"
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
          )}
        </div>

        {lines.length > 0 ? (
          <div className="border-t border-line bg-paper px-5 py-5">
            <div className="flex items-baseline justify-between">
              <span className="label text-muted">Subtotal</span>
              <span className="font-display text-xl">{naira(subtotal)}</span>
            </div>
            <p className="mt-1 text-sm text-muted">Delivery is calculated at checkout.</p>
            <Link href="/cart" onClick={() => setOpen(false)} className="btn btn-solid mt-4 w-full">
              Checkout
            </Link>
            <a
              href={whatsappLink(
                `Hello ${brand.name} — I would like to order:\n` +
                  lines.map((l) => `• ${l.name} (size ${l.size}) x${l.qty} — ${naira(l.price * l.qty)}`).join("\n") +
                  `\nSubtotal: ${naira(subtotal)}`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="label mt-3 block text-center text-muted underline underline-offset-4 hover:text-clay"
            >
              Or order on WhatsApp
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
