import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { brand } from "@/lib/brand";
import { CATEGORIES } from "@/lib/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${brand.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${brand.url}/shop`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${brand.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${brand.url}/size-guide`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${brand.url}/delivery-returns`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${brand.url}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const categories: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
    url: `${brand.url}/shop?category=${encodeURIComponent(c)}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const items: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${brand.url}/product/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticPages, ...categories, ...items];
}
