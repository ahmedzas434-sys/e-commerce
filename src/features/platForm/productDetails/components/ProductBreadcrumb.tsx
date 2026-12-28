import { IconChevronRight, IconHomeFilled } from "@tabler/icons-react";
import Link from "next/link";
import type { Product } from "@/shared/types/product";
import { ROUTES } from "@/shared/utils/routes";

type Props = { product: Product };

export default function ProductBreadcrumb({ product }: Props) {
  const { title, category, subcategory } = product;
  const links = [
    { label: "Home", href: ROUTES.home },
    { label: category.name, href: ROUTES.category(category._id) },
    ...subcategory.map(({ _id, name }) => ({
      label: name,
      href: ROUTES.shopWith({ subcategory: _id }),
    })),
  ];

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        {links.map(({ label, href }, index) => (
          <li key={href} className="text-muted flex items-center gap-3">
            <Link
              href={href}
              className="hover:text-primary-600 flex items-center gap-1.5"
            >
              {index === 0 && <IconHomeFilled size={14} />}
              {label}
            </Link>
            <IconChevronRight size={14} aria-hidden />
          </li>
        ))}
        <li
          aria-current="page"
          className="text-navy min-w-0 font-medium wrap-break-word"
        >
          {title}
        </li>
      </ol>
    </nav>
  );
}
