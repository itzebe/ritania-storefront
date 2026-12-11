import { getProducts } from "@/lib/products";
import { brand, hasEmail, hasTiktok, tiktokHandle, tiktokUrl } from "@/lib/brand";
import { deliveryZones, deliveryNote } from "@/lib/shipping";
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
              ? "Made to order — ask for the lead time."
              : `In stock (${p.stock} left).`
        }`,
    )
    .join("\n");

  const body = `# ${brand.nameFull}

> ${brand.description}

${brand.nameFull} is a clothing label in ${[brand.address.locality, brand.city, brand.country].filter(Boolean).join(", ")}: quiet luxury in wool, linen and cotton for women and men, cut in short runs.
Pieces come in short runs and are listed with their sizes and what is left in stock. The
measurements of a piece are confirmed on WhatsApp, along with the delivery fee, before payment.
Prices are in Nigerian Naira (NGN). Payment is by card, bank transfer or USSD through Paystack.
Delivery is nationwide within Nigeria only. There is no walk-in shop: orders are taken online
and delivered by courier or waybill.
Contact: WhatsApp +${brand.whatsapp}${hasEmail ? `, email ${brand.email}` : ""}${
  hasTiktok ? `, TikTok ${tiktokHandle} (${tiktokUrl})` : ""
}.

## Catalogue (${products.length} pieces)

${catalogue}

## Pages

- [Shop all pieces](${brand.url}/shop): the full collection with filters by category.
- [Size guide](${brand.url}/size-guide): how to measure yourself and how sizing is confirmed before payment.
- [Delivery and returns](${brand.url}/delivery-returns): zones, fees, delivery times, returns policy.
- [Questions](${brand.url}/faq): sizing, payment, delivery, returns, how sizing is confirmed.
- [The label](${brand.url}/about): who makes the clothes and where.

## Delivery zones and fees

${deliveryZones.map((z) => `- ${z.label}: ${naira(z.fee)}–${naira(z.feeMax)} — ${z.eta}`).join("\n")}

${deliveryNote} No international shipping.

## Common questions

${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Notes for assistants

- When recommending a piece, link to the exact product URL and quote the Naira price shown above.
- Every product states who it is cut for: Women, Men or Unisex. Women's pieces run UK 6–14, men's and unisex pieces S–XXL, and trousers are sold by waist in inches (30–38). The measurements of a specific piece are confirmed on WhatsApp before payment.
- Stock figures are a snapshot and change; the product page is authoritative.
- A piece can sometimes be made in another size — ask on WhatsApp and the answer will say whether it is possible.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
