import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { isAdmin } from "@/lib/auth";
import { canWrite, writeBinary } from "@/lib/storage";
import { slugify } from "@/lib/products";

export const dynamic = "force-dynamic";

const MAX_BYTES = 2_500_000;

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  if (!canWrite)
    return NextResponse.json({ error: "Uploads need a GitHub token (GITHUB_TOKEN, GITHUB_REPO)." }, { status: 503 });

  const body = (await request.json().catch(() => ({}))) as { data?: string; name?: string };
  const data = String(body.data ?? "");
  const match = /^data:(image\/(webp|jpeg|png));base64,([A-Za-z0-9+/=]+)$/.exec(data);
  if (!match) return NextResponse.json({ error: "Send a WebP, JPEG or PNG image." }, { status: 400 });

  const buffer = Buffer.from(match[3], "base64");
  if (buffer.byteLength > MAX_BYTES)
    return NextResponse.json({ error: "Image is too large after compression (max 2.5MB)." }, { status: 413 });

  const ext = match[2] === "jpeg" ? "jpg" : match[2];
  const hash = createHash("sha1").update(buffer).digest("hex").slice(0, 10);
  const base = slugify(String(body.name ?? "piece")).slice(0, 40) || "piece";
  const path = `public/uploads/${base}-${hash}.${ext}`;

  await writeBinary(path, buffer, `Upload image for ${base}`);
  return NextResponse.json({ url: `/uploads/${base}-${hash}.${ext}` });
}
