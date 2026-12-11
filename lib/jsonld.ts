import { brand, hasAddress, hasEmail, hasTiktok, tiktokUrl } from "./brand";
import type { Product } from "./types";

/** Only states what is actually configured: no invented address, pin or opening hours. */
export function clothingStore() {
  const sameAs = [`https://wa.me/${brand.whatsapp}`];
  if (hasTiktok) sameAs.push(tiktokUrl);

  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": `${brand.url}/#store`,
    name: brand.nameFull,
    description: brand.description,
    url: brand.url,
    telephone: `+${brand.whatsapp}`,
    priceRange: "₦₦",
    currenciesAccepted: "NGN",
    paymentAccepted: "Card, Bank transfer, USSD",
    ...(hasAddress
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: brand.address.street || undefined,
            addressLocality: brand.address.locality || undefined,
            addressRegion: brand.address.region || undefined,
            postalCode: brand.address.postalCode || undefined,
            addressCountry: brand.address.countryCode,
          },
        }
      : {}),
    ...(hasEmail ? { email: brand.email } : {}),
    sameAs,
    ...(brand.established ? { foundingDate: brand.established } : {}),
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
    material: product.details.find((d) => /cotton|silk|linen|wool|mohair|knit/i.test(d)),
    audience: {
      "@type": "PeopleAudience",
      suggestedGender: product.audience === "Unisex" ? "unisex" : product.audience.toLowerCase(),
    },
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
