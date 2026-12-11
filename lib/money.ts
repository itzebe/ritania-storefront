import { brand } from "./brand";

const fmt = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export function naira(amount: number): string {
  return fmt.format(amount).replace("NGN", brand.currencySymbol).replace(/\s+/g, " ").trim();
}

/** Paystack works in the smallest unit (kobo). */
export function toKobo(amountNaira: number): number {
  return Math.round(amountNaira * 100);
}

export function parsePrice(input: unknown): number | null {
  const n = typeof input === "number" ? input : Number(String(input).replace(/[^\d.]/g, ""));
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n);
}
