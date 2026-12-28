"use client";

import Link from "next/link";
import { useCategories } from "@/shared/hooks/useCategories";
import { ROUTES } from "@/shared/utils/routes";

const names = ["Electronics", "Men's Fashion", "Women's Fashion"];

type Props = { className: string };

/** Finds each category by name, so the link always has the right id. */
export default function FooterCategoryLinks({ className }: Props) {
  const { data: categories } = useCategories();

  return names.map((name) => {
    const category = categories?.find((item) => item.name === name);

    return (
      <li key={name}>
        {/* Until the id is known, the link opens the list of categories. */}
        <Link
          href={category ? ROUTES.category(category._id) : ROUTES.categories}
          className={className}
        >
          {name}
        </Link>
      </li>
    );
  });
}
