import BrandsScreen from "@/features/platForm/brands/screen/BrandsScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Brands",
  description: "Find products from your favorite brands at FreshCart.",
  path: ROUTES.brands,
});

export default function BrandsPage() {
  return <BrandsScreen />;
}
