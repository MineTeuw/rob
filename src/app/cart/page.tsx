import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Cart",
  description:
    "Review the products in your RobRunCheats cart, change quantities and see your order summary.",
};

export default function CartPage() {
  return (
    <main id="main">
      <div id="ipsLayout_mainArea">
        <CartView />
      </div>
    </main>
  );
}
