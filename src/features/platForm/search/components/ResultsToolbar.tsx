import { IconLayoutGridFilled, IconList } from "@tabler/icons-react";
import type { ReactNode } from "react";
import SortSelect from "@/shared/components/ui/SortSelect";
import type { UpdateFilters } from "../hooks/useSearchFilters";
import { SORT_OPTIONS, type SearchFilters } from "../utils/searchFilters";
import ActiveFilters from "./ActiveFilters";

const views = [
  { value: "grid", label: "Grid view", Icon: IconLayoutGridFilled },
  { value: "list", label: "List view", Icon: IconList },
] as const;

type Props = {
  filters: SearchFilters;
  updateFilters: UpdateFilters;
  /** The Filters button of small screens. */
  filtersButton: ReactNode;
};

export default function ResultsToolbar({
  filters,
  updateFilters,
  filtersButton,
}: Props) {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {filtersButton}
          <div className="border-line flex rounded-lg border bg-white p-1">
            {views.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={filters.view === value}
                onClick={() => updateFilters(() => ({ view: value }))}
                className={`flex h-10 w-9 items-center justify-center rounded-md transition-colors ${filters.view === value ? "bg-primary-600 text-white" : "text-muted hover:bg-gray-100"}`}
              >
                <Icon size={20} />
              </button>
            ))}
          </div>
        </div>
        <SortSelect
          options={SORT_OPTIONS}
          value={filters.sort}
          onChange={(sort) => updateFilters(() => ({ sort }))}
        />
      </div>
      <ActiveFilters filters={filters} updateFilters={updateFilters} />
    </div>
  );
}
