import type { Metadata } from "next";
import ShopScreen from "@/features/platForm/shop/screen/ShopScreen";

export const metadata: Metadata = {
  title: "Shop | FreshCart",
};

export default function ShopPage() {
  return <ShopScreen />;
}
