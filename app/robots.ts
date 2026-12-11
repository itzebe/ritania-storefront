import type { MetadataRoute } from "next";
import { brand } from "@/lib/brand";

const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "cohere-ai",
  "Meta-ExternalAgent",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/cart", "/order/"] },
      { userAgent: AI_AGENTS, allow: "/", disallow: ["/admin", "/api/", "/cart", "/order/"] },
    ],
    sitemap: `${brand.url}/sitemap.xml`,
    host: brand.url,
  };
}
