import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { getProducts, saveProducts, validateProduct } from "@/lib/products";
import { canWrite } from "@/lib/storage";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

function refresh() {
  revalidatePath("/", "layout");
}

export async function GET() {
  const products = await getProducts();
  return NextResponse.json({ products, canWrite, admin: await isAdmin() });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  if (!canWrite)
    return NextResponse.json(
      { error: "Saving is disabled: connect a GitHub token (GITHUB_TOKEN, GITHUB_REPO) to write products." },
      { status: 503 },
    );

  const parsed = validateProduct(await request.json().catch(() => ({})));
  if (!parsed.ok) return NextResponse.json({ error: "Check the form.", fields: parsed.errors }, { status: 422 });

  const products = await getProducts();
  const now = new Date().toISOString();
  const slug = parsed.product.slug;
  if (products.some((p) => p.slug === slug)) {
    return NextResponse.json(
      { error: "A piece with that name already exists. Change the name or the URL.", fields: { name: "Name already used." } },
      { status: 409 },
    );
  }

  const product: Product = {
    ...parsed.product,
    id: parsed.product.id || slug,
    createdAt: parsed.product.createdAt ?? now,
    updatedAt: now,
  };

  await saveProducts([product, ...products], `Add product: ${product.name}`);
  refresh();
  return NextResponse.json({ ok: true, product });
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  if (!canWrite) return NextResponse.json({ error: "Saving is disabled: connect a GitHub token." }, { status: 503 });

  const body = (await request.json().catch(() => ({}))) as { id?: string };
  const id = String(body.id ?? "");
  if (!id) return NextResponse.json({ error: "Missing product id." }, { status: 400 });

  const parsed = validateProduct(body);
  if (!parsed.ok) return NextResponse.json({ error: "Check the form.", fields: parsed.errors }, { status: 422 });

  const products = await getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return NextResponse.json({ error: "That piece no longer exists." }, { status: 404 });

  if (products.some((p) => p.slug === parsed.product.slug && p.id !== id)) {
    return NextResponse.json(
      { error: "Another piece already uses that URL.", fields: { name: "Name already used." } },
      { status: 409 },
    );
  }

  const updated: Product = {
    ...products[index],
    ...parsed.product,
    id,
    createdAt: products[index].createdAt,
    updatedAt: new Date().toISOString(),
  };
  products[index] = updated;

  await saveProducts(products, `Update product: ${updated.name}`);
  refresh();
  return NextResponse.json({ ok: true, product: updated });
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  if (!canWrite) return NextResponse.json({ error: "Saving is disabled: connect a GitHub token." }, { status: 503 });

  const id = new URL(request.url).searchParams.get("id") ?? "";
  const products = await getProducts();
  const target = products.find((p) => p.id === id);
  if (!target) return NextResponse.json({ error: "That piece no longer exists." }, { status: 404 });

  await saveProducts(
    products.filter((p) => p.id !== id),
    `Remove product: ${target.name}`,
  );
  refresh();
  return NextResponse.json({ ok: true });
}
