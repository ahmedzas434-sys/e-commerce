import { IconFilterFilled, IconX } from "@tabler/icons-react";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import { useBrands } from "@/shared/hooks/useBrands";
import { useCategories } from "@/shared/hooks/useCategories";
import { formatPrice } from "@/shared/utils/price";
import type { UpdateFilters } from "../hooks/useSearchFilters";
import { NO_FILTERS, type SearchFilters } from "../utils/searchFilters";

function getPriceText(min?: number, max?: number) {
  if (min && max) return `${formatPrice(min)} to ${formatPrice(max)}`;
  return min ? `From ${formatPrice(min)}` : `Up to ${formatPrice(max ?? 0)}`;
}

type Chip = {
  key: string;
  label: string;
  /** The name is still on its way. */
  isLoading?: boolean;
  /** What changes when the chip is removed. */
  remove: Parameters<UpdateFilters>[0];
};
type Props = { filters: SearchFilters; updateFilters: UpdateFilters };

export default function ActiveFilters({ filters, updateFilters }: Props) {
  const categories = useCategories();
  const brands = useBrands();
  const { query, min, max } = filters;

  const chips: Chip[] = [];
  if (query) {
    chips.push({
      key: "query",
      label: `"${query}"`,
      remove: () => ({ query: "" }),
    });
  }
  for (const id of filters.categories) {
    chips.push({
      key: id,
      label: categories.data?.find(({ _id }) => _id === id)?.name ?? "Category",
      isLoading: categories.isPending,
      remove: (current) => ({
        categories: current.categories.filter((item) => item !== id),
      }),
    });
  }
  for (const id of filters.brands) {
    chips.push({
      key: id,
      label: brands.data?.find(({ _id }) => _id === id)?.name ?? "Brand",
      isLoading: brands.isPending,
      remove: (current) => ({
        brands: current.brands.filter((item) => item !== id),
      }),
    });
  }
  if (min || max) {
    chips.push({
      key: "price",
      label: getPriceText(min, max),
      remove: () => ({ min: undefined, max: undefined }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
      <p className="text-muted flex items-center gap-1">
        <IconFilterFilled size={14} />
        Active:
      </p>
      <ul aria-label="Active filters" className="contents">
        {chips.map(({ key, label, isLoading, remove }) => (
          <li
            key={key}
            className="flex max-w-full items-center gap-1 rounded-full bg-gray-100 pl-3 text-xs font-medium"
          >
            {isLoading ? (
              <SkeletonText className="w-20" />
            ) : (
              <span className="truncate">{label}</span>
            )}
            <button
              type="button"
              aria-label={`Remove filter ${label}`}
              onClick={() => updateFilters(remove)}
              className="hover:text-primary-600 rounded-full p-1.5 transition-colors"
            >
              <IconX size={14} />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => updateFilters(() => NO_FILTERS)}
        className="text-muted hover:text-primary-600 ml-2 text-xs underline transition-colors"
      >
        Clear all
      </button>
    </div>
  );
}
