import { IconSearch } from "@tabler/icons-react";
import Link from "next/link";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import { ROUTES } from "@/shared/utils/routes";
import { useDraft } from "../hooks/useDraft";

type Props = {
  query: string;
  /** The line under the title. Undefined while searching. */
  status?: string;
  onSearch: (query: string) => void;
};

export default function SearchHeader({ query, status, onSearch }: Props) {
  const [draft, setDraft] = useDraft(query);

  return (
    <div className="border-line border-b bg-white py-6">
      <div className="container">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm">
            <li className="text-muted flex items-center gap-2">
              <Link href={ROUTES.home} className="hover:text-primary-600">
                Home
              </Link>
              <span aria-hidden>/</span>
            </li>
            <li aria-current="page" className="text-navy font-medium">
              Search Results
            </li>
          </ol>
        </nav>

        <search>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onSearch(draft.trim());
            }}
            className="relative mt-4 max-w-2xl"
          >
            <IconSearch
              size={20}
              className="text-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
            />
            <input
              type="search"
              // For a search before the scripts arrive: /Search?q=...
              name="q"
              aria-label="Search for a product"
              placeholder="Search for products..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="border-line text-navy placeholder:text-muted focus:border-primary-600 focus:ring-primary-100 w-full rounded-xl border bg-white py-3 pr-4 pl-12 text-lg focus:ring-2 focus:outline-none"
            />
          </form>
        </search>

        <h1 className="text-navy mt-4 text-2xl font-bold wrap-break-word">
          {query ? `Search Results for "${query}"` : "Search Results"}
        </h1>
        <div role="status" className="text-muted mt-1 text-sm">
          {status ?? (
            <>
              <span className="sr-only">Searching products</span>
              <SkeletonText className="w-48" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
