import { getProducts } from "@/lib/products";
import { brand } from "@/lib/brand";

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c] as string,
  );
}

/** Google Merchant / RSS 2.0 product feed. */
export async function GET() {
  const products = await getProducts();

  const items = products
    .map((p) => {
      const link = `${brand.url}/product/${p.slug}`;
      return `    <item>
      <title>${escapeXml(p.name)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(p.description)}</description>
      <g:id>${escapeXml(p.id)}</g:id>
      <g:title>${escapeXml(p.name)}</g:title>
      <g:description>${escapeXml(p.summary)}</g:description>
      <g:link>${link}</g:link>
      <g:image_link>${brand.url}${p.images[0] ?? ""}</g:image_link>
      <g:price>${p.price}.00 NGN</g:price>
      ${p.compareAtPrice ? `<g:sale_price>${p.price}.00 NGN</g:sale_price>` : ""}
      <g:availability>${p.stock === 0 ? "out_of_stock" : "in_stock"}</g:availability>
      <g:condition>new</g:condition>
      <g:brand>${escapeXml(brand.name)}</g:brand>
      <g:google_product_category>Apparel &amp; Accessories &gt; Clothing</g:google_product_category>
      <g:product_type>${escapeXml(p.category)}</g:product_type>
      <g:shipping>
        <g:country>NG</g:country>
        <g:service>Standard</g:service>
        <g:price>2500.00 NGN</g:price>
      </g:shipping>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(brand.nameFull)}</title>
    <link>${brand.url}</link>
    <description>${escapeXml(brand.description)}</description>
    <language>en-NG</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
