import Link from "next/link";
import type { ReactNode } from "react";
import { SkeletonText } from "./Skeleton";
import { ROUTES } from "@/shared/utils/routes";

const colors = {
  green: "from-primary-600 via-primary-500 to-primary-400",
  purple: "from-violet-600 via-violet-500 to-purple-400",
};

// The banners of the design are not all equally high: 224, 230 and 240px.
const heights = {
  short: "min-h-56",
  normal: "min-h-57.5",
  tall: "min-h-60",
};

// Terms and Privacy Policy have the large one. On a phone both look the same.
const sizes = {
  normal: {
    section: "py-8",
    row: "mt-6 gap-5",
    icon: "size-16 rounded-2xl",
    title: "text-2xl sm:text-4xl",
    subtitle: "mt-1",
  },
  large: {
    section: "py-8 sm:py-16",
    row: "mt-6 gap-5 sm:mt-8 sm:gap-6",
    icon: "size-16 rounded-2xl sm:size-20 sm:rounded-3xl",
    title: "text-2xl sm:text-5xl sm:leading-none",
    subtitle: "mt-1 sm:mt-2 sm:text-lg",
  },
};

type Props = {
  /** Undefined while its name is loading. */
  title?: string;
  subtitle: string;
  icon: ReactNode;
  color?: keyof typeof colors;
  height?: keyof typeof heights;
  size?: keyof typeof sizes;
  /** Pages between Home and this one. */
  parents?: { label: string; href: string }[];
  /** Name of this page in the breadcrumb, when it differs from the title. */
  breadcrumbLabel?: string;
};

export default function PageBanner({
  title,
  subtitle,
  icon,
  color = "green",
  height = "normal",
  size = "normal",
  parents = [],
  breadcrumbLabel = title,
}: Props) {
  const links = [{ label: "Home", href: ROUTES.home }, ...parents];
  const styles = sizes[size];

  return (
    <section
      className={`flex items-center bg-linear-to-br text-white ${styles.section} ${heights[height]} ${colors[color]}`}
    >
      <div className="container">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            {links.map(({ label, href }) => (
              <li key={href} className="flex items-center gap-2 text-white/80">
                <Link
                  href={href}
                  className="hover:text-white focus-visible:outline-white"
                >
                  {label}
                </Link>
                <span aria-hidden>/</span>
              </li>
            ))}
            <li aria-current="page" className="font-medium">
              {breadcrumbLabel ?? <SkeletonText className="w-24" />}
            </li>
          </ol>
        </nav>

        <div className={`flex items-center ${styles.row}`}>
          <div
            className={`flex shrink-0 items-center justify-center bg-white/20 shadow-lg ring-1 ring-white/30 ${styles.icon}`}
          >
            {icon}
          </div>
          <div className="min-w-0">
            <h1
              className={`font-bold tracking-tight wrap-break-word ${styles.title}`}
            >
              {title ?? <SkeletonText className="w-48" />}
            </h1>
            <p className={`text-white/90 ${styles.subtitle}`}>{subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
