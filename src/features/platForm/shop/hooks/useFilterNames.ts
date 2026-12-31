import { useBrands } from "@/shared/hooks/useBrands";
import { useCategories } from "@/shared/hooks/useCategories";
import { useSubcategories } from "@/shared/hooks/useSubcategories";
import type { ShopFilters } from "@/shared/utils/routes";

/**
 * The URL has only ids. This finds their names, once the lists arrive. An
 * unknown id has no name: then isLoading is false and the name is undefined.
 */
export function useFilterNames({ category, subcategory, brand }: ShopFilters) {
  const categories = useCategories();
  // Load these lists only when their filter is used.
  const subcategories = useSubcategories(undefined, Boolean(subcategory));
  const brands = useBrands(Boolean(brand));

  const isLoading =
    (Boolean(category) && categories.isPending) ||
    (Boolean(subcategory) && subcategories.isPending) ||
    (Boolean(brand) && brands.isPending);

  const names = {
    category: categories.data?.find(({ _id }) => _id === category)?.name,
    subcategory: subcategories.data?.find(({ _id }) => _id === subcategory)
      ?.name,
    brand: brands.data?.find(({ _id }) => _id === brand)?.name,
  };

  return { names, isLoading };
}
