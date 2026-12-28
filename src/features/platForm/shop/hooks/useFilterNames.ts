import { useBrands } from "@/shared/hooks/useBrands";
import { useCategories } from "@/shared/hooks/useCategories";
import { useSubcategories } from "@/shared/hooks/useSubcategories";
import type { ShopFilters } from "@/shared/utils/routes";

/** The URL has only ids. This finds their names, once the lists arrive. */
export function useFilterNames({ category, subcategory, brand }: ShopFilters) {
  const categories = useCategories();
  // Load these lists only when their filter is used.
  const subcategories = useSubcategories(undefined, Boolean(subcategory));
  const brands = useBrands(Boolean(brand));

  return {
    category: categories.data?.find(({ _id }) => _id === category)?.name,
    subcategory: subcategories.data?.find(({ _id }) => _id === subcategory)
      ?.name,
    brand: brands.data?.find(({ _id }) => _id === brand)?.name,
  };
}
