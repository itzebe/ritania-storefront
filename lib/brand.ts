/**
 * Everything the shop owner is likely to change lives here.
 * Safe to import from client components: only NEXT_PUBLIC_* values are read.
 */
const env = (key: string, fallback = "") => (process.env[key] ?? fallback).trim();

const tiktok = env("NEXT_PUBLIC_TIKTOK", "wearwithnancy");

export const brand = {
  name: env("NEXT_PUBLIC_BRAND_NAME", "Ritania"),
  byline: env("NEXT_PUBLIC_BRAND_BYLINE", "by Nancy Imperio"),
  nameFull: env("NEXT_PUBLIC_BRAND_NAME_FULL", "Ritania by Nancy Imperio"),
  tagline: env("NEXT_PUBLIC_TAGLINE", "Quiet luxury clothing from Lagos."),
  description: env(
    "NEXT_PUBLIC_DESCRIPTION",
    "Ritania by Nancy Imperio is a clothing label in Lagos, Nigeria: quiet luxury in wool, linen and cotton, cut for women and men in short runs. It sells online only: every piece is listed with the sizes it comes in, paid for in Naira, and delivered nationwide.",
  ),
  established: env("NEXT_PUBLIC_BRAND_ESTABLISHED", "2021"),
  city: env("NEXT_PUBLIC_CITY", "Lagos"),
  country: "Nigeria",
  /** There is no walk-in shop, so these stay empty unless one opens. */
  address: {
    street: env("NEXT_PUBLIC_ADDRESS_STREET"),
    locality: env("NEXT_PUBLIC_ADDRESS_LOCALITY"),
    region: env("NEXT_PUBLIC_ADDRESS_REGION", "Lagos"),
    postalCode: env("NEXT_PUBLIC_ADDRESS_POSTAL"),
    countryCode: "NG",
  },
  hours: env("NEXT_PUBLIC_HOURS"),
  whatsapp: env("NEXT_PUBLIC_WHATSAPP", "2349049613899"),
  email: env("NEXT_PUBLIC_EMAIL", "ritaniaofficial@gmail.com"),
  tiktok,
  url: env("NEXT_PUBLIC_SITE_URL", "http://localhost:3000").replace(/\/$/, ""),
  currency: "NGN",
  currencySymbol: "₦",
};

/** Only claim an address, an email or a handle when one is configured. */
export const hasAddress = Boolean(brand.address.street || brand.address.locality);
export const hasEmail = Boolean(brand.email);
export const hasTiktok = Boolean(tiktok);

const handleOf = (value: string) =>
  `@${(value.replace(/^@/, "").replace(/\/$/, "").split("/").pop() ?? "").trim()}`;

export const tiktokHandle = handleOf(tiktok);
export const tiktokUrl = tiktok.startsWith("http")
  ? tiktok
  : `https://tiktok.com/${tiktokHandle}`;

/** Shown wherever a customer is told how long a reply takes. */
export const replyTime = "usually within the hour";

export const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "The label" },
  { href: "/size-guide", label: "Size guide" },
  { href: "/faq", label: "Help" },
] as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${brand.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(message)}`;
}
