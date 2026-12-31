import { useSearchParams } from "next/navigation";
import { ROUTES } from "@/shared/utils/routes";
import { readFilters } from "../utils/readFilters";
import {
  DEFAULT_SORT,
  SORT_OPTIONS,
  type SortValue,
} from "../utils/sortOptions";

/** The URL is the only place that holds the filters and the sorting. */
export function useShopFilters() {
  const searchParams = useSearchParams();
  const filters = readFilters((name) => searchParams.get(name));
  const sort =
    SORT_OPTIONS.find(({ value }) => value === searchParams.get("sort"))
      ?.value ?? DEFAULT_SORT;

  /** Changes the URL without asking the server for the page again. */
  function setSort(newSort: SortValue) {
    window.history.replaceState(
      null,
      "",
      ROUTES.shopWith({ ...filters, sort: newSort }),
    );
  }

  return { filters, sort, setSort };
}
