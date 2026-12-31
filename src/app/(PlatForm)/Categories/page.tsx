import CategoriesScreen from "@/features/platForm/categories/screen/CategoriesScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Categories",
  description: "Browse all FreshCart categories, from fashion to electronics.",
  path: ROUTES.categories,
});

export default function CategoriesPage() {
  return <CategoriesScreen />;
}
