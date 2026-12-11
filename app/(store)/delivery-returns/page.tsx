import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs } from "@/lib/jsonld";
import { deliveryZones, deliveryNote } from "@/lib/shipping";
import { naira } from "@/lib/money";
import { brand, whatsappLink } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Delivery & returns",
  description:
    "Delivery across Nigeria by courier or waybill, what it costs, and when a piece can be replaced or refunded.",
  alternates: { canonical: "/delivery-returns" },
};

export default function DeliveryPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", href: "/" }, { name: "Delivery & returns", href: "/delivery-returns" }])} />

      <section className="shell py-14">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label text-muted">Shipping</p>
            <h1 className="mt-2 text-3xl md:text-4xl">Delivery &amp; returns</h1>
            <p className="mt-4 max-w-[34ch] text-muted">
              Everything leaves from {brand.city}. Close by is one to two working days; other states
              go by waybill.
            </p>
            <a
              href={whatsappLink(`Hello ${brand.name}, I have a delivery question.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line mt-6"
            >
              Ask about your order
            </a>
          </div>

          <div className="min-w-0 md:col-span-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <caption className="label mb-3 text-left text-muted">Where we deliver</caption>
                <thead>
                  <tr className="border-y border-ink">
                    <th scope="col" className="label py-3 pr-4">Zone</th>
                    <th scope="col" className="label py-3 pr-4">Time</th>
                    <th scope="col" className="label py-3 text-right">Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveryZones.map((z) => (
                    <tr key={z.id} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-normal">{z.label}</th>
                      <td className="py-3 pr-4 text-muted">{z.eta}</td>
                      <td className="py-3 text-right font-mono">
                        {naira(z.fee)}–{naira(z.feeMax)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-sm text-muted">{deliveryNote}</p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-xl">Delivery</h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-2">
                  <li>Nothing is sent until the payment is confirmed.</li>
                  <li>Pieces go out by courier in Lagos and by waybill to other states.</li>
                  <li>You get the tracking details on WhatsApp the day it is sent.</li>
                  <li>We do not ship outside Nigeria yet.</li>
                </ul>
              </div>
              <div>
                <h2 className="text-xl">Returns</h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-2">
                  <li>We do not refund for a change of mind.</li>
                  <li>
                    If the piece you ordered is not available, or the mistake is ours — wrong item,
                    wrong size, a fault — you get a replacement or a refund.
                  </li>
                  <li>Tell us the day it arrives, with photos, before sending anything back.</li>
                  <li>Message us with your order reference so we can find the order.</li>
                </ul>
              </div>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <h2 className="text-xl">Payment</h2>
              <p className="mt-3 text-sm text-ink-2">
                You can pay on this site by card, bank transfer or USSD through Paystack, or order
                on WhatsApp and pay by transfer. The total — including delivery — is confirmed with
                you before you pay. All prices are in Naira.
              </p>
              <p className="mt-3 text-sm text-muted">
                Something wrong with a payment? Quote your order reference and{" "}
                <a href={whatsappLink(`Hello ${brand.name}, I need help with a payment.`)} className="link-underline" target="_blank" rel="noopener noreferrer">
                  message us
                </a>{" "}
                — or{" "}
                <Link href="/faq" className="link-underline">
                  read the questions page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
