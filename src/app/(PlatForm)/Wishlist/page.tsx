import WishlistScreen from "@/features/platForm/wishlist/screen/WishlistScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "My Wishlist",
  description: "The products you saved at FreshCart.",
  path: ROUTES.wishlist,
  isHidden: true,
});

export default function WishlistPage() {
  return <WishlistScreen />;
}
