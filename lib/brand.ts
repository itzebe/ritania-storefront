/**
 * Everything the shop owner is likely to change lives here.
 * Safe to import from client components: only NEXT_PUBLIC_* values are read.
 */
const env = (key: string, fallback = "") => (process.env[key] ?? fallback).trim();

const street = env("NEXT_PUBLIC_ADDRESS_STREET");
const locality = env("NEXT_PUBLIC_ADDRESS_LOCALITY");
const instagram = env("NEXT_PUBLIC_INSTAGRAM");

export const brand = {
  name: env("NEXT_PUBLIC_BRAND_NAME", "Ritania"),
  byline: env("NEXT_PUBLIC_BRAND_BYLINE", "by Nancy Imperio"),
  nameFull: env("NEXT_PUBLIC_BRAND_NAME_FULL", "Ritania by Nancy Imperio"),
  tagline: env("NEXT_PUBLIC_TAGLINE", "Ready-to-wear from Lagos."),
  description: env(
    "NEXT_PUBLIC_DESCRIPTION",
    "Ritania by Nancy Imperio is a ready-to-wear label in Lagos, Nigeria. Every piece is listed with its sizes and measurements, paid for on the site in Naira, and delivered nationwide.",
  ),
  established: env("NEXT_PUBLIC_BRAND_ESTABLISHED"),
  city: env("NEXT_PUBLIC_CITY", "Lagos"),
  country: "Nigeria",
  address: {
    street,
    locality,
    region: env("NEXT_PUBLIC_ADDRESS_REGION", "Lagos"),
    postalCode: env("NEXT_PUBLIC_ADDRESS_POSTAL"),
    countryCode: "NG",
  },
  hours: env("NEXT_PUBLIC_HOURS"),
  whatsapp: env("NEXT_PUBLIC_WHATSAPP", "2348000000000"),
  instagram,
  email: env("NEXT_PUBLIC_EMAIL"),
  url: env("NEXT_PUBLIC_SITE_URL", "http://localhost:3000").replace(/\/$/, ""),
  currency: "NGN",
  currencySymbol: "₦",
};

/** Only claim an address, an email or a handle when one is configured. */
export const hasAddress = Boolean(street || locality);
export const hasEmail = Boolean(brand.email);
export const hasInstagram = Boolean(instagram);
export const instagramUrl = instagram.startsWith("http")
  ? instagram
  : `https://instagram.com/${instagram.replace(/^@/, "")}`;
export const instagramHandle = instagram.startsWith("http")
  ? `@${instagram.replace(/\/$/, "").split("/").pop() ?? ""}`
  : `@${instagram.replace(/^@/, "")}`;
export const studioLabel = locality ? `${locality} studio` : `${brand.city} studio`;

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
