import { useSearchParams } from "next/navigation";
import {
  getSearchUrl,
  readFilters,
  type SearchFilters,
} from "../utils/searchFilters";

export type UpdateFilters = (
  getChanges: (current: SearchFilters) => Partial<SearchFilters>,
) => void;

/** The URL is the only place that holds the filters. */
export function useSearchFilters() {
  const filters = readFilters(useSearchParams());

  /** Adds a step to the history, so the back button undoes the change. */
  const updateFilters: UpdateFilters = (getChanges) => {
    // Read the URL again: two quick clicks can come before the next render.
    const current = readFilters(new URLSearchParams(window.location.search));
    const url = getSearchUrl({ ...current, ...getChanges(current) });
    if (url !== getSearchUrl(current)) window.history.pushState(null, "", url);
  };

  return { filters, updateFilters };
}
