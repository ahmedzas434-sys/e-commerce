import type { Metadata } from "next";
import MyOrdersScreen from "@/features/platForm/myOrders/screen/MyOrdersScreen";

export const metadata: Metadata = {
  title: "My Orders | FreshCart",
};

export default function MyOrdersPage() {
  return <MyOrdersScreen />;
}
