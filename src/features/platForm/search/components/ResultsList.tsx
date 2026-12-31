import { IconSearch } from "@tabler/icons-react";
import EmptyState from "@/shared/components/ui/EmptyState";
import ProductCard from "@/shared/components/ui/ProductCard";
import ProductCardSkeleton from "@/shared/components/ui/ProductCardSkeleton";
import type { Product } from "@/shared/types/product";
import type { SearchFilters } from "../utils/searchFilters";

// About one screen. A row of the list is lower than a row of the grid.
const skeletonCounts = { grid: 12, list: 5 };
const layouts = {
  grid: "grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 xl:grid-cols-4 *:nth-[-n+2]:enter-up-3 md:*:nth-[-n+3]:enter-up-3 xl:*:nth-[-n+4]:enter-up-3",
  list: "space-y-4 *:first:enter-up-3",
};

type Props = {
  /** Undefined while loading. */
  products?: Product[];
  view: SearchFilters["view"];
  clearUrl: string;
};

export default function ResultsList({ products, view, clearUrl }: Props) {
  if (!products) {
    return (
      <div className={layouts[view]}>
        {Array.from({ length: skeletonCounts[view] }, (_, index) => (
          <ProductCardSkeleton key={index} view={view} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        look="search"
        icon={<IconSearch size={36} />}
        title="No Products Found"
        text="Try adjusting your search or filters to find what you're looking for."
        action={{ label: "Clear Filters", href: clearUrl }}
      />
    );
  }

  return (
    <div className={layouts[view]}>
      {products.map((product) => (
        <ProductCard key={product._id} product={product} view={view} />
      ))}
    </div>
  );
}
