"use client";

import ErrorState from "@/shared/components/ui/ErrorState";
import { useProducts } from "@/shared/hooks/useProducts";
import FiltersDialog from "../components/FiltersDialog";
import FiltersPanel from "../components/FiltersPanel";
import ResultsList from "../components/ResultsList";
import ResultsToolbar from "../components/ResultsToolbar";
import SearchHeader from "../components/SearchHeader";
import { useSearchFilters } from "../hooks/useSearchFilters";
import { getSearchUrl, NO_FILTERS } from "../utils/searchFilters";
import { searchProducts } from "../utils/searchProducts";

export default function SearchScreen() {
  const { filters, updateFilters } = useSearchFilters();
  // The API has no search, so we load every product and search here.
  const products = useProducts();
  const results = products.data && searchProducts(products.data, filters);

  const count = `${results?.length} ${results?.length === 1 ? "product" : "products"}`;
  // No status yet means a gray line.
  let status: string | undefined;
  if (results) status = `We found ${count} for you`;
  else if (products.isError) status = "The search did not work.";

  const panel = (
    <FiltersPanel filters={filters} updateFilters={updateFilters} />
  );

  return (
    <main className="bg-page">
      <SearchHeader
        query={filters.query}
        status={status}
        onSearch={(query) => updateFilters(() => ({ query }))}
      />

      <div className="animate-enter container gap-8 py-8 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
        <aside
          aria-label="Filters"
          className="border-line hidden rounded-2xl border bg-white p-6 lg:block"
        >
          {panel}
        </aside>

        <div>
          <ResultsToolbar
            filters={filters}
            updateFilters={updateFilters}
            filtersButton={
              <FiltersDialog closeLabel={results ? `Show ${count}` : "Close"}>
                {panel}
              </FiltersDialog>
            }
          />
          {products.isError && !results ? (
            <ErrorState
              message={products.error.message}
              onRetry={() => products.refetch()}
              isRetrying={products.isFetching}
            />
          ) : (
            <ResultsList
              products={results}
              view={filters.view}
              clearUrl={getSearchUrl({ ...filters, ...NO_FILTERS })}
            />
          )}
        </div>
      </div>
    </main>
  );
}
