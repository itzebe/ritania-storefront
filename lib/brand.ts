/**
 * Everything the shop owner is likely to change lives here.
 * Safe to import from client components: only NEXT_PUBLIC_* values are read.
 */
export const brand = {
  name: "ÀSÀ",
  nameFull: "ÀSÀ Studio",
  tagline: "Ready-to-wear, cut and sewn in Lagos.",
  description:
    "ÀSÀ is a Lagos ready-to-wear label working in adire, aso-oke and hand-dyed cotton. Small runs, made to be worn for years.",
  established: 2019,
  city: "Lagos",
  country: "Nigeria",
  address: {
    street: "12B Adeniran Ogunsanya Street",
    locality: "Surulere",
    region: "Lagos",
    postalCode: "101241",
    countryCode: "NG",
  },
  geo: { lat: 6.5002, lng: 3.3541 },
  hours: "Mon–Sat 10:00–19:00",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "2348012345678",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "https://instagram.com/asastudio",
  email: "hello@asastudio.ng",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  currency: "NGN",
  currencySymbol: "₦",
} as const;

export const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "1";

export const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "The studio" },
  { href: "/size-guide", label: "Size guide" },
  { href: "/faq", label: "Help" },
] as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${brand.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(message)}`;
}
