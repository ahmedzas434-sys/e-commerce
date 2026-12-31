import CartScreen from "@/features/platForm/card/screen/CartScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Shopping Cart",
  description: "The products in your FreshCart cart.",
  path: ROUTES.cart,
  isHidden: true,
});

export default function CardPage() {
  return <CartScreen />;
}
