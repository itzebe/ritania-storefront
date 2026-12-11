import "server-only";
import { readJson, writeText } from "./storage";
import { AUDIENCES, CATEGORIES, type Audience, type Category, type Product } from "./types";
import { parsePrice } from "./money";

const FILE = "data/products.json";

export async function getProducts(): Promise<Product[]> {
  const list = await readJson<Product[]>(FILE, []);
  return list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function saveProducts(products: Product[], message: string) {
  await writeText(FILE, JSON.stringify(products, null, 2) + "\n", message);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug);
}

export async function getFeatured(limit = 4): Promise<Product[]> {
  const all = await getProducts();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export type ShopQuery = {
  q?: string;
  category?: string;
  audience?: string;
  size?: string;
  sort?: string;
  max?: string;
};

export function filterProducts(all: Product[], query: ShopQuery): Product[] {
  const q = (query.q ?? "").trim().toLowerCase();
  let list = all;
  if (query.category && CATEGORIES.includes(query.category as Category)) {
    list = list.filter((p) => p.category === query.category);
  }
  if (query.audience && AUDIENCES.includes(query.audience as Audience)) {
    list = list.filter((p) => p.audience === query.audience);
  }
  if (query.size) {
    list = list.filter((p) => p.sizes.map((s) => s.toLowerCase()).includes(query.size!.toLowerCase()));
  }
  if (query.max && Number.isFinite(Number(query.max))) {
    const max = Number(query.max);
    list = list.filter((p) => p.price <= max);
  }
  if (q) {
    const terms = q.split(/\s+/).filter(Boolean);
    list = list.filter((p) => {
      const haystack = [p.name, p.category, p.summary, p.description, ...p.colours, ...p.details]
        .join(" ")
        .toLowerCase();
      return terms.every((t) => haystack.includes(t));
    });
  }
  switch (query.sort) {
    case "price-asc":
      return [...list].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...list].sort((a, b) => b.price - a.price);
    case "name":
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    default:
      return list;
  }
}

export function audienceCounts(products: Product[]) {
  return AUDIENCES.map((audience) => ({
    audience,
    count: products.filter((p) => p.audience === audience).length,
  }));
}

export function categoryCounts(all: Product[]) {
  return CATEGORIES.map((c) => ({
    category: c,
    count: all.filter((p) => p.category === c).length,
  }));
}

export function relatedProducts(all: Product[], product: Product, limit = 3): Product[] {
  const sameCategory = all.filter((p) => p.id !== product.id && p.category === product.category);
  const others = all.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export type ValidationResult =
  | { ok: true; product: Omit<Product, "id" | "createdAt" | "updatedAt"> & { id?: string; createdAt?: string } }
  | { ok: false; errors: Record<string, string> };

export function validateProduct(input: unknown): ValidationResult {
  const errors: Record<string, string> = {};
  const raw = (input ?? {}) as Record<string, unknown>;

  const name = String(raw.name ?? "").trim();
  if (name.length < 2) errors.name = "Give the piece a name.";

  const price = parsePrice(raw.price);
  if (price === null || price <= 0) errors.price = "Enter a price above ₦0.";

  const category = String(raw.category ?? "");
  if (!CATEGORIES.includes(category as Category)) errors.category = "Choose a category.";

  const audience = String(raw.audience ?? "Unisex");
  if (!AUDIENCES.includes(audience as Audience)) errors.audience = "Choose who the piece is cut for.";

  const summary = String(raw.summary ?? "").trim();
  if (summary.length < 10) errors.summary = "Write one line describing the piece (10+ characters).";

  const description = String(raw.description ?? "").trim();
  if (description.length < 30) errors.description = "Describe the piece in a paragraph (30+ characters).";

  const sizes = Array.isArray(raw.sizes)
    ? raw.sizes.map((s) => String(s).trim()).filter(Boolean)
    : String(raw.sizes ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

  const images = Array.isArray(raw.images) ? raw.images.map(String).filter(Boolean) : [];
  if (images.length === 0) errors.images = "Add at least one photo.";

  const details = Array.isArray(raw.details)
    ? raw.details.map((d) => String(d).trim()).filter(Boolean)
    : String(raw.details ?? "")
        .split("\n")
        .map((d) => d.trim())
        .filter(Boolean);

  const colours = Array.isArray(raw.colours)
    ? raw.colours.map((c) => String(c).trim()).filter(Boolean)
    : String(raw.colours ?? "")
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);

  const stockRaw = raw.stock;
  const stock =
    stockRaw === null || stockRaw === "" || stockRaw === undefined || stockRaw === "made-to-order"
      ? null
      : Math.max(0, Math.floor(Number(stockRaw) || 0));

  const compareAt = parsePrice(raw.compareAtPrice);
  if (Object.keys(errors).length) return { ok: false, errors };

  const slug = slugify(String(raw.slug ?? "") || name);

  return {
    ok: true,
    product: {
      id: typeof raw.id === "string" && raw.id ? raw.id : slug,
      slug,
      name,
      category: category as Category,
      audience: audience as Audience,
      price: price!,
      compareAtPrice: compareAt && compareAt > price! ? compareAt : undefined,
      summary,
      description,
      details,
      sizes: sizes.length ? sizes : ["One size"],
      colours,
      images,
      stock,
      featured: Boolean(raw.featured),
      createdAt: typeof raw.createdAt === "string" ? raw.createdAt : undefined,
    },
  };
}
