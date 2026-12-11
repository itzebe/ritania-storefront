import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbs } from "@/lib/jsonld";
import { deliveryZones, FREE_DELIVERY_THRESHOLD } from "@/lib/shipping";
import { naira } from "@/lib/money";
import { brand, whatsappLink } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Delivery & returns",
  description:
    "Delivery times and prices to every state in Nigeria, how to return a piece within seven days, and how payment works.",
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
              Everything ships from {brand.city}. Lagos is next-day; the rest of Nigeria is two to five
              working days.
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
                      <td className="py-3 text-right font-mono">{z.fee === 0 ? "Free" : naira(z.fee)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="text-xl">Delivery</h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-2">
                  <li>Orders placed before 14:00 WAT are packed the same day.</li>
                  <li>Free Lagos delivery on orders over {naira(FREE_DELIVERY_THRESHOLD)}.</li>
                  <li>You get a tracking number on WhatsApp the day it ships.</li>
                  <li>We do not ship outside Nigeria yet.</li>
                </ul>
              </div>
              <div>
                <h2 className="text-xl">Returns</h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-2">
                  <li>Seven days from delivery, unworn and with tags attached.</li>
                  <li>Message us with your order reference before sending anything back.</li>
                  <li>Return shipping is paid by the customer.</li>
                  <li>Made-to-measure and bridal pieces are excluded.</li>
                  <li>Refunds go back to the card or account used to pay, within five working days of inspection.</li>
                </ul>
              </div>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <h2 className="text-xl">Payment</h2>
              <p className="mt-3 text-sm text-ink-2">
                Payments are processed by Paystack and confirmed on this site before an order is
                packed. You can pay with a Verve, Mastercard or Visa debit card, by bank transfer, or
                by USSD. All prices are in Naira and include VAT where it applies.
              </p>
              <p className="mt-3 text-sm text-muted">
                Something wrong with a payment? Quote your order reference and{" "}
                <a href={whatsappLink(`Hello ${brand.name}, I need help with a payment.`)} className="link-underline" target="_blank" rel="noopener noreferrer">
                  message the studio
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
