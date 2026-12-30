import type { Metadata } from "next";
import WishlistScreen from "@/features/platForm/wishlist/screen/WishlistScreen";

export const metadata: Metadata = {
  title: "My Wishlist | FreshCart",
};

export default function WishlistPage() {
  return <WishlistScreen />;
}
