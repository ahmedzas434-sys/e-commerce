import type { Metadata } from "next";
import CheckoutScreen from "@/features/platForm/checkout/screen/CheckoutScreen";

export const metadata: Metadata = {
  title: "Checkout | FreshCart",
};

export default function CheckoutPage() {
  return <CheckoutScreen />;
}
