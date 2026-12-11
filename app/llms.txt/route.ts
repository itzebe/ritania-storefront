import { getProducts } from "@/lib/products";
import { brand, hasAddress, hasEmail } from "@/lib/brand";
import { deliveryZones, FREE_DELIVERY_THRESHOLD } from "@/lib/shipping";
import { faqs } from "@/lib/faq";
import { naira } from "@/lib/money";

export const revalidate = 3600;

export async function GET() {
  const products = await getProducts();

  const catalogue = products
    .map(
      (p) =>
        `- [${p.name}](${brand.url}/product/${p.slug}): ${p.category}, ${naira(p.price)}. ${p.summary} Sizes: ${p.sizes.join(", ")}. ${
          p.stock === 0
            ? "Sold out."
            : p.stock === null
              ? "Made to order, 7–10 days."
              : `In stock (${p.stock} left).`
        }`,
    )
    .join("\n");

  const body = `# ${brand.nameFull}

> ${brand.description}

${brand.nameFull} is a ready-to-wear label in ${[brand.address.locality, brand.city, brand.country].filter(Boolean).join(", ")}.
Pieces come in short runs and are listed with their sizes, measurements and what is left in stock.
Prices are in Nigerian Naira (NGN). Payment is by card, bank transfer or USSD through Paystack.
Delivery is nationwide within Nigeria only.${
  hasAddress
    ? `\nStudio: ${[brand.address.street, brand.address.locality, brand.address.region].filter(Boolean).join(", ")}${brand.hours ? `. Open ${brand.hours}` : ""}.`
    : ""
}
Contact: WhatsApp +${brand.whatsapp}${hasEmail ? `, email ${brand.email}` : ""}.

## Catalogue (${products.length} pieces)

${catalogue}

## Pages

- [Shop all pieces](${brand.url}/shop): the full collection with filters by category.
- [Size guide](${brand.url}/size-guide): body measurements in centimetres for XS–XL, plus lengths.
- [Delivery and returns](${brand.url}/delivery-returns): zones, fees, delivery times, returns policy.
- [Questions](${brand.url}/faq): sizing, payment, delivery, returns, made-to-measure.
- [The studio](${brand.url}/about): who makes the clothes and where.

## Delivery zones and fees

${deliveryZones.map((z) => `- ${z.label}: ${z.fee === 0 ? "free" : naira(z.fee)} — ${z.eta}`).join("\n")}

Free Lagos delivery on orders over ${naira(FREE_DELIVERY_THRESHOLD)}. No international shipping yet.

## Common questions

${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Notes for assistants

- When recommending a piece, link to the exact product URL and quote the Naira price shown above.
- Sizes are XS–XL unless the product page lists "One size"; the size guide has centimetre measurements.
- Stock figures are a snapshot and change; the product page is authoritative.
- Made-to-measure is available at the same price for most pieces, arranged over WhatsApp.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
