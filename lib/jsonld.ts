import { brand } from "./brand";
import type { Product } from "./types";

export function clothingStore() {
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": `${brand.url}/#store`,
    name: brand.nameFull,
    description: brand.description,
    url: brand.url,
    image: `${brand.url}/uploads/hero.jpg`,
    telephone: `+${brand.whatsapp}`,
    priceRange: "₦₦",
    currenciesAccepted: "NGN",
    paymentAccepted: "Card, Bank transfer, USSD",
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.address.street,
      addressLocality: brand.address.locality,
      addressRegion: brand.address.region,
      postalCode: brand.address.postalCode,
      addressCountry: brand.address.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: brand.geo.lat, longitude: brand.geo.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: [brand.instagram, `https://wa.me/${brand.whatsapp}`],
  };
}

export function productLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${brand.url}/product/${product.slug}#product`,
    name: product.name,
    description: product.description,
    image: product.images.map((src) => `${brand.url}${src}`),
    sku: product.id,
    brand: { "@type": "Brand", name: brand.name },
    category: product.category,
    color: product.colours.join(", ") || undefined,
    material: product.details.find((d) => /cotton|silk|linen|wool|adire|aso/i.test(d)),
    audience: { "@type": "PeopleAudience", suggestedGender: "unisex" },
    offers: {
      "@type": "Offer",
      url: `${brand.url}/product/${product.slug}`,
      priceCurrency: "NGN",
      price: product.price,
      availability:
        product.stock === 0 ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${brand.url}/#store` },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: 2500, currency: "NGN" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "NG" },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "NG",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/ReturnShippingFees",
      },
    },
  };
}

export function breadcrumbs(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${brand.url}${item.href}`,
    })),
  };
}

export function itemList(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${brand.nameFull} — collection`,
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${brand.url}/product/${p.slug}`,
      name: p.name,
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
