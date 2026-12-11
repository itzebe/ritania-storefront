import type { Metadata } from "next";
import Link from "next/link";
import { paystackConfigured, verifyTransaction } from "@/lib/paystack";
import { recordOrder } from "@/lib/orders";
import { naira } from "@/lib/money";
import { brand, studioLabel, whatsappLink } from "@/lib/brand";
import { ClearCart } from "@/components/clear-cart";
import type { Customer, Order, OrderItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order status",
  robots: { index: false, follow: false },
};

type Meta = {
  reference?: string;
  items?: OrderItem[];
  subtotal?: number;
  delivery?: number;
  total?: number;
  zoneLabel?: string;
  customer?: Customer;
};

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ reference: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { reference: pathReference } = await params;
  const sp = await searchParams;
  const reference = pathReference || first(sp.reference) || first(sp.trxref) || "";

  let order: Order | null = null;
  let failure = "";

  if (!reference) {
    failure = "No order reference was supplied.";
  } else if (!paystackConfigured()) {
    failure = "Payments are not configured on this deployment yet.";
  } else {
    try {
      const verified = await verifyTransaction(reference);
      const meta = (verified.metadata ?? {}) as Meta;
      if (verified.status !== "success") {
        failure = `This payment is marked “${verified.status}”. Nothing has been charged twice — you can try again.`;
      } else if (!meta.items || typeof meta.total !== "number") {
        failure = "We could not read the order details for this payment. Message us on WhatsApp and we will sort it out.";
      } else if (verified.amount !== Math.round(meta.total * 100)) {
        failure = "The amount paid does not match the order total. We have not shipped anything — please contact us.";
      } else {
        const paidOrder: Order = {
          reference: verified.reference,
          items: meta.items,
          subtotal: meta.subtotal ?? 0,
          delivery: meta.delivery ?? 0,
          deliveryZone: meta.zoneLabel ?? "",
          total: meta.total,
          customer: meta.customer ?? { name: "", email: "", phone: "", address: "", city: "", state: "" },
          status: "paid",
          channel: verified.channel,
          paidAt: verified.paidAt ?? new Date().toISOString(),
        };
        order = await recordOrder(paidOrder);
      }
    } catch (err) {
      console.error("Paystack verify failed", { reference, err });
      failure = "We could not reach the payment service to confirm this order. Refresh in a minute, or message us on WhatsApp.";
    }
  }

  if (!order) {
    return (
      <section className="shell py-20">
        <div className="mx-auto max-w-xl">
          <p className="label text-clay">Payment not confirmed</p>
          <h1 className="mt-3 text-3xl">We could not confirm this payment.</h1>
          <p className="mt-4 text-muted">{failure}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/cart" className="btn btn-solid">
              Back to the bag
            </Link>
            <a
              href={whatsappLink(`Hello ${brand.name}, I need help with order ${reference || "(no reference)"}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              Message the studio
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            Nothing is charged unless Paystack confirms it. If money left your account, quote reference{" "}
            <span className="font-mono text-ink">{reference || "—"}</span> and we will trace it.
          </p>
        </div>
      </section>
    );
  }

  const message =
    `Hello ${brand.name}, I just paid for order ${order.reference}.\n` +
    order.items.map((i) => `• ${i.name} (size ${i.size}) x${i.qty}`).join("\n") +
    `\nTotal: ${naira(order.total)}`;

  return (
    <section className="shell py-14">
      <ClearCart />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label text-moss">Payment received</p>
          <h1 className="mt-3 text-3xl md:text-4xl">Thank you — your order is in.</h1>
          <p className="mt-4 max-w-[46ch] text-muted">
            We have your order and will confirm dispatch on WhatsApp. A Paystack receipt is on its way
            to {order.customer.email}.
          </p>

          <div className="mt-8 border border-line">
            <div className="flex items-baseline justify-between border-b border-line bg-paper-2/50 px-4 py-3">
              <span className="label text-muted">Reference</span>
              <span className="font-mono text-sm">{order.reference}</span>
            </div>
            <ul className="divide-y divide-line">
              {order.items.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="flex items-start justify-between gap-4 px-4 py-4">
                  <div>
                    <p className="text-[0.95rem]">{item.name}</p>
                    <p className="label mt-1 text-muted">
                      Size {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <p className="font-mono text-sm">{naira(item.unitPrice * item.qty)}</p>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 border-t border-line px-4 py-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-mono">{naira(order.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery — {order.deliveryZone}</dt>
                <dd className="font-mono">{order.delivery === 0 ? "Free" : naira(order.delivery)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2">
                <dt className="label">Paid</dt>
                <dd className="font-display text-lg">{naira(order.total)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Confirm on WhatsApp
            </a>
            <Link href="/shop" className="btn btn-line">
              Keep shopping
            </Link>
          </div>
        </div>

        <aside className="md:col-span-5">
          <div className="border border-line bg-paper-2/40 p-6">
            <h2 className="label text-muted">Delivering to</h2>
            <address className="mt-3 not-italic leading-relaxed">
              {order.customer.name}
              <br />
              {order.customer.address}
              <br />
              {order.customer.city}, {order.customer.state}
              <br />
              {order.customer.phone}
            </address>
            <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
              {order.deliveryZone.toLowerCase().includes("pick up") || order.delivery === 0
                ? `Ready for pickup at the ${studioLabel} within 24 hours.`
                : "Lagos orders arrive in 1–2 working days; nationwide in 2–5. You will get a tracking number on WhatsApp."}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
