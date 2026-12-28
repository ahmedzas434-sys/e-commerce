import { IconSearch } from "@tabler/icons-react";
import EmptyState from "@/shared/components/ui/EmptyState";
import ProductCard from "@/shared/components/ui/ProductCard";
import ProductCardSkeleton from "@/shared/components/ui/ProductCardSkeleton";
import Skeleton from "@/shared/components/ui/Skeleton";
import type { Product } from "@/shared/types/product";
import type { SearchFilters } from "../utils/searchFilters";

const SKELETON_COUNT = 8;
const layouts = {
  grid: "grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 xl:grid-cols-4",
  list: "space-y-4",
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
        {Array.from({ length: SKELETON_COUNT }, (_, index) =>
          view === "grid" ? (
            <ProductCardSkeleton key={index} />
          ) : (
            <Skeleton key={index} className="h-48" />
          ),
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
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
