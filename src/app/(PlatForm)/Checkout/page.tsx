import CheckoutScreen from "@/features/platForm/checkout/screen/CheckoutScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Checkout",
  description: "Choose your address and how to pay for your FreshCart order.",
  path: ROUTES.checkout,
  isHidden: true,
});

export default function CheckoutPage() {
  return <CheckoutScreen />;
}
