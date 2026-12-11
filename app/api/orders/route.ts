import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const orders = await getOrders();
  return NextResponse.json({ orders });
}
