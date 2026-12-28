import Button from "@/shared/components/ui/Button";
import { useBrands } from "@/shared/hooks/useBrands";
import { useCategories } from "@/shared/hooks/useCategories";
import type { UpdateFilters } from "../hooks/useSearchFilters";
import { NO_FILTERS, type SearchFilters } from "../utils/searchFilters";
import CheckboxList from "./CheckboxList";
import PriceRange from "./PriceRange";

/** Adds the id, or takes it away when it is already there. */
function toggle(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

type Props = { filters: SearchFilters; updateFilters: UpdateFilters };

export default function FiltersPanel({ filters, updateFilters }: Props) {
  const categories = useCategories();
  const brands = useBrands();

  return (
    // Each group has its own div, because a <fieldset> draws its title above its
    // padding.
    <div className="divide-line divide-y *:py-6 *:first:pt-0 *:last:pb-0">
      <div>
        <CheckboxList
          title="Categories"
          items={categories.data}
          error={categories.error?.message}
          onRetry={() => categories.refetch()}
          checkedIds={filters.categories}
          onToggle={(id) =>
            updateFilters((current) => ({
              categories: toggle(current.categories, id),
            }))
          }
        />
      </div>
      <div>
        <PriceRange
          min={filters.min}
          max={filters.max}
          onChange={(prices) => updateFilters(() => prices)}
        />
      </div>
      <div>
        <CheckboxList
          title="Brands"
          items={brands.data}
          error={brands.error?.message}
          onRetry={() => brands.refetch()}
          checkedIds={filters.brands}
          onToggle={(id) =>
            updateFilters((current) => ({ brands: toggle(current.brands, id) }))
          }
        />
      </div>
      <div>
        <Button
          variant="outline"
          onClick={() => updateFilters(() => NO_FILTERS)}
          className="w-full text-sm"
        >
          Clear All Filters
        </Button>
      </div>
    </div>
  );
}
