import { IconChevronRight, IconHomeFilled } from "@tabler/icons-react";
import Link from "next/link";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import type { Product } from "@/shared/types/product";
import { ROUTES } from "@/shared/utils/routes";

const list = "flex flex-wrap items-center gap-x-3 gap-y-1 text-sm";
const item = "text-muted flex items-center gap-3";
const homeText = (
  <>
    <IconHomeFilled size={14} />
    Home
  </>
);
const arrow = <IconChevronRight size={14} aria-hidden />;

export function ProductBreadcrumbSkeleton() {
  return (
    <div className={list}>
      <div className={item}>
        <span className="flex items-center gap-1.5">{homeText}</span>
        {arrow}
      </div>
      <div className={item}>
        <SkeletonText className="w-26" />
        {arrow}
      </div>
      <div className={item}>
        <SkeletonText className="w-26" />
        {arrow}
      </div>
      <SkeletonText className="w-48" />
    </div>
  );
}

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
      <ol className={list}>
        {links.map(({ label, href }, index) => (
          <li key={href} className={item}>
            <Link
              href={href}
              className="hover:text-primary-600 flex items-center gap-1.5"
            >
              {index === 0 ? homeText : label}
            </Link>
            {arrow}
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
