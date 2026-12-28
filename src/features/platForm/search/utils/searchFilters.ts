import { ROUTES } from "@/shared/utils/routes";

export const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Rating" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
] as const;

export type SearchFilters = {
  query: string;
  /** Ids. Empty means every category, or every brand. */
  categories: string[];
  brands: string[];
  min?: number;
  max?: number;
  sort: (typeof SORT_OPTIONS)[number]["value"];
  view: "grid" | "list";
};

/** What "Clear all" goes back to. The sorting and the view stay. */
export const NO_FILTERS = {
  query: "",
  categories: [],
  brands: [],
  min: undefined,
  max: undefined,
} satisfies Partial<SearchFilters>;

function readIds(text: string | null) {
  return [...new Set(text?.split(",").filter(Boolean))];
}

/** Anything that is not a whole number above 0 counts as "no limit". */
export function readPrice(text: string | null) {
  return text && /^\d+$/.test(text) ? Number(text) || undefined : undefined;
}

export function readFilters(params: URLSearchParams): SearchFilters {
  return {
    query: params.get("q")?.trim() ?? "",
    categories: readIds(params.get("category")),
    brands: readIds(params.get("brand")),
    min: readPrice(params.get("min")),
    max: readPrice(params.get("max")),
    sort:
      SORT_OPTIONS.find(({ value }) => value === params.get("sort"))?.value ??
      "relevance",
    view: params.get("view") === "list" ? "list" : "grid",
  };
}

/** The opposite of readFilters. Default values stay out of the URL. */
export function getSearchUrl(filters: SearchFilters) {
  const { query, categories, brands, min, max, sort, view } = filters;

  return ROUTES.search(query, {
    category: categories.join(","),
    brand: brands.join(","),
    min: min ? String(min) : "",
    max: max ? String(max) : "",
    sort: sort === "relevance" ? "" : sort,
    view: view === "grid" ? "" : view,
  });
}
