import { IconX } from "@tabler/icons-react";
import Link from "next/link";
import Skeleton from "@/shared/components/ui/Skeleton";
import { ROUTES, type ShopFilters } from "@/shared/utils/routes";
import type { SortValue } from "../utils/sortOptions";

const labels = {
  category: "Category",
  subcategory: "Subcategory",
  brand: "Brand",
};
const filterKeys = ["category", "subcategory", "brand"] as const;

type Props = {
  filters: ShopFilters;
  names: ShopFilters;
  /** The names are still on their way. */
  isLoading: boolean;
  sort: SortValue;
};

/** Each chip is a link to the same page without that filter. */
export default function FilterChips({
  filters,
  names,
  isLoading,
  sort,
}: Props) {
  const activeKeys = filterKeys.filter((key) => filters[key]);
  if (activeKeys.length === 0) return null;

  return (
    <ul aria-label="Active filters" className="mb-6 flex flex-wrap gap-2">
      {activeKeys.map((key) => {
        const text = names[key] ? `${labels[key]}: ${names[key]}` : labels[key];

        return (
          <li key={key}>
            <Link
              href={ROUTES.shopWith({ ...filters, [key]: undefined, sort })}
              scroll={false}
              aria-label={`Remove filter ${text}`}
              className="bg-primary-100 text-primary-700 hover:bg-primary-200 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors"
            >
              {isLoading && !names[key] ? (
                <>
                  {labels[key]}:
                  <Skeleton className="h-[0.8em] w-20 rounded" />
                </>
              ) : (
                text
              )}
              <IconX size={16} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
