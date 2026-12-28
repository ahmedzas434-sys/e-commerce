import type { Product } from "@/shared/types/product";
import { getPrice } from "@/shared/utils/price";
import { sortProducts } from "@/shared/utils/sortProducts";
import type { SearchFilters } from "./searchFilters";

/** Keeps the products that pass every filter, then sorts them. */
export function searchProducts(products: Product[], filters: SearchFilters) {
  const { categories, brands, min = 0, max = Infinity, sort } = filters;
  const words = filters.query.toLowerCase().split(/\s+/);
  const hasEveryWord = (text: string) =>
    words.every((word) => text.toLowerCase().includes(word));

  const found = products.filter((product) => {
    const { title, brand, category } = product;
    const price = getPrice(product).current;

    return (
      hasEveryWord(`${title} ${brand.name} ${category.name}`) &&
      (categories.length === 0 || categories.includes(category._id)) &&
      (brands.length === 0 || brands.includes(brand._id)) &&
      price >= min &&
      price <= max
    );
  });

  if (sort !== "relevance") return sortProducts(found, sort);

  // A word in the title says more than a word in the brand or category name.
  return [
    ...found.filter(({ title }) => hasEveryWord(title)),
    ...found.filter(({ title }) => !hasEveryWord(title)),
  ];
}
