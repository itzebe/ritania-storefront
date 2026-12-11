import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { paystackConfigured } from "@/lib/paystack";

export const metadata: Metadata = {
  title: "Your bag",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartView paymentsReady={paystackConfigured()} />;
}
