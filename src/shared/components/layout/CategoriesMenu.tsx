import { IconChevronDown } from "@tabler/icons-react";
import Link from "next/link";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import { useCategories } from "@/shared/hooks/useCategories";
import { ROUTES } from "@/shared/utils/routes";
import Dropdown from "./Dropdown";

const names = [
  "Electronics",
  "Women's Fashion",
  "Men's Fashion",
  "Beauty & Health",
];

const itemBox = "block px-4 py-2.5 font-medium";
const item = `hover:bg-primary-50 hover:text-primary-600 text-gray-600 transition-colors ${itemBox}`;

type Props = { buttonClassName: string };

/** The Categories menu of the desktop header: a few chosen categories. */
export default function CategoriesMenu({ buttonClassName }: Props) {
  const { data, isPending, isError, error } = useCategories();

  // Found by name, so the links always have the right ids. A name the API
  // doesn't have is left out.
  const categories = names.flatMap(
    (name) => data?.find((category) => category.name === name) ?? [],
  );

  return (
    <Dropdown
      buttonClassName={`${buttonClassName} group aria-expanded:text-primary-600 flex items-center gap-1.5`}
      // mt-6 is the space under the button, so the panel touches the header.
      panelClassName="left-0 mt-6 w-50 rounded-b-xl border-x border-b pb-2 shadow-xl"
      label={
        <>
          Categories
          <IconChevronDown
            size={16}
            className="transition-transform duration-200 group-aria-expanded:rotate-180"
          />
        </>
      }
    >
      <Link href={ROUTES.categories} className={item}>
        All Categories
      </Link>
      {isPending &&
        names.map((name) => (
          <div key={name} className={itemBox}>
            <SkeletonText className="w-28" />
          </div>
        ))}
      {isError && (
        <p className="px-4 py-2.5 text-sm text-red-600">{error.message}</p>
      )}
      {categories.map(({ _id, name }) => (
        <Link key={_id} href={ROUTES.category(_id)} className={item}>
          {name}
        </Link>
      ))}
    </Dropdown>
  );
}
