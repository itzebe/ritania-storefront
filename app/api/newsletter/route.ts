import { NextResponse } from "next/server";
import { canWrite, readJson, writeText } from "@/lib/storage";

export const dynamic = "force-dynamic";

const FILE = "data/subscribers.json";
const MAX = 5000;

type Entry = { email: string; at: string };

export async function POST(request: Request) {
  if (!canWrite) {
    return NextResponse.json(
      { error: "Saving is disabled on this deployment. Join over WhatsApp instead." },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => ({}))) as { email?: string };
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 160);

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 422 });
  }

  const list = await readJson<Entry[]>(FILE, []);
  if (list.some((entry) => entry.email === email)) {
    return NextResponse.json({ ok: true, already: true });
  }
  if (list.length >= MAX) {
    return NextResponse.json({ error: "The list is full. Message us on WhatsApp." }, { status: 507 });
  }

  await writeText(FILE, JSON.stringify([{ email, at: new Date().toISOString() }, ...list], null, 2) + "\n", "Add newsletter subscriber");
  return NextResponse.json({ ok: true });
}
