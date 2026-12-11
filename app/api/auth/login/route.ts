import { NextResponse } from "next/server";
import { adminConfigured, checkPassword, setSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const attempts = new Map<string, { count: number; reset: number }>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 8;

function throttled(ip: string) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || entry.reset < now) {
    attempts.set(ip, { count: 1, reset: now + WINDOW });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return NextResponse.json(
      { error: "No admin password is set. Add ADMIN_PASSWORD to the environment." },
      { status: 503 },
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (throttled(ip)) {
    return NextResponse.json({ error: "Too many attempts. Try again in ten minutes." }, { status: 429 });
  }

  const body = (await request.json().catch(() => ({}))) as { password?: string };
  const password = String(body.password ?? "");

  if (!checkPassword(password)) {
    return NextResponse.json({ error: "That password is not right." }, { status: 401 });
  }

  await setSession();
  return NextResponse.json({ ok: true });
}
