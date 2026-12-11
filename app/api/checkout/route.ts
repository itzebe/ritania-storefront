import { NextResponse } from "next/server";
import { getProducts } from "@/lib/products";
import { findZone, FREE_DELIVERY_THRESHOLD } from "@/lib/shipping";
import { initializeTransaction, paystackConfigured } from "@/lib/paystack";
import { toKobo } from "@/lib/money";
import { brand } from "@/lib/brand";
import type { Customer, OrderItem } from "@/lib/types";

export const dynamic = "force-dynamic";

type Body = {
  items?: { id?: string; size?: string; qty?: number }[];
  customer?: Partial<Customer>;
  zone?: string;
};

const MAX_QTY = 10;

function clean(value: unknown, max = 120): string {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(request: Request) {
  if (!paystackConfigured()) {
    return NextResponse.json(
      { error: "Card payment is not switched on yet. Order on WhatsApp and we will send a payment link." },
      { status: 503 },
    );
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const customer: Customer = {
    name: clean(body.customer?.name, 80),
    email: clean(body.customer?.email, 120),
    phone: clean(body.customer?.phone, 30),
    address: clean(body.customer?.address, 200),
    city: clean(body.customer?.city, 60),
    state: clean(body.customer?.state, 60),
    note: clean(body.customer?.note, 300),
  };

  const zone = findZone(clean(body.zone, 40));
  const rawItems = Array.isArray(body.items) ? body.items : [];

  if (rawItems.length === 0) return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  if (!zone) return NextResponse.json({ error: "Choose a delivery option." }, { status: 400 });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(customer.email))
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  if (customer.name.length < 2) return NextResponse.json({ error: "Enter your full name." }, { status: 400 });
  if (customer.phone.replace(/\D/g, "").length < 10)
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  if (zone.id !== "pickup" && customer.address.length < 8)
    return NextResponse.json({ error: "Enter a delivery address." }, { status: 400 });

  const catalogue = await getProducts();
  const items: OrderItem[] = [];

  for (const raw of rawItems) {
    const product = catalogue.find((p) => p.id === raw.id);
    if (!product) return NextResponse.json({ error: "One of the pieces is no longer available." }, { status: 409 });
    const size = clean(raw.size, 20);
    if (!product.sizes.includes(size))
      return NextResponse.json({ error: `Size ${size} is not available for ${product.name}.` }, { status: 409 });
    const qty = Math.floor(Number(raw.qty));
    if (!Number.isFinite(qty) || qty < 1 || qty > MAX_QTY)
      return NextResponse.json({ error: "Check the quantities in your bag." }, { status: 400 });
    if (product.stock !== null && product.stock < qty)
      return NextResponse.json(
        { error: `${product.name} has only ${product.stock} left in size ${size}.` },
        { status: 409 },
      );

    items.push({
      productId: product.id,
      name: product.name,
      size,
      qty,
      unitPrice: product.price,
      image: product.images[0],
    });
  }

  const subtotal = items.reduce((n, i) => n + i.unitPrice * i.qty, 0);
  const isLagos = zone.id.startsWith("lagos");
  const delivery = isLagos && subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : zone.fee;
  const total = subtotal + delivery;

  const reference = `ASA-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const origin = brand.url.startsWith("http://localhost") ? new URL(request.url).origin : brand.url;

  try {
    const init = await initializeTransaction({
      email: customer.email,
      amountKobo: toKobo(total),
      reference,
      callbackUrl: `${origin}/order`,
      metadata: {
        reference,
        items,
        subtotal,
        delivery,
        total,
        zone: zone.id,
        zoneLabel: zone.label,
        customer,
      },
    });
    return NextResponse.json({ authorization_url: init.authorization_url, reference: init.reference });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Payment could not start.";
    console.error("Paystack initialize failed", { reference, message });
    return NextResponse.json({ error: "Payment could not start. Please try again or order on WhatsApp." }, { status: 502 });
  }
}
