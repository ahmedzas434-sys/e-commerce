import { useSearchParams } from "next/navigation";
import { ROUTES, type ShopFilters } from "@/shared/utils/routes";
import {
  DEFAULT_SORT,
  SORT_OPTIONS,
  type SortValue,
} from "../utils/sortProducts";

// An id of this API is 24 hexadecimal characters. It answers any other text
// with a server error, so we ignore it.
const ID_PATTERN = /^[0-9a-f]{24}$/i;

/** The URL is the only place that holds the filters and the sorting. */
export function useShopFilters() {
  const searchParams = useSearchParams();

  function readId(name: string) {
    const id = searchParams.get(name);
    return id && ID_PATTERN.test(id) ? id : undefined;
  }

  const filters: ShopFilters = {
    category: readId("category"),
    subcategory: readId("subcategory"),
    brand: readId("brand"),
  };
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
