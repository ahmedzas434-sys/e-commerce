import type { Metadata } from "next";
import CartScreen from "@/features/platForm/card/screen/CartScreen";

export const metadata: Metadata = {
  title: "Shopping Cart | FreshCart",
};

export default function CardPage() {
  return <CartScreen />;
}
