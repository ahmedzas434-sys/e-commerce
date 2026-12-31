import MyOrdersScreen from "@/features/platForm/myOrders/screen/MyOrdersScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "My Orders",
  description: "Your FreshCart orders and where they are.",
  path: ROUTES.orders,
  isHidden: true,
});

export default function MyOrdersPage() {
  return <MyOrdersScreen />;
}
