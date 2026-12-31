import type { Metadata } from "next";
import CheckoutView from "@/components/checkout/CheckoutView";
import "./checkout.css";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Pay for ROB RUN External with Litecoin. Send LTC and your download unlocks automatically.",
};

export default function CheckoutPage() {
  return (
    <main id="main">
      <div id="ipsLayout_mainArea">
        <CheckoutView />
      </div>
    </main>
  );
}
