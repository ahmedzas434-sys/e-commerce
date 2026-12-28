import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/shared/utils/routes";

// The purple banner of the design is a little taller than the green ones.
const colors = {
  green: "min-h-57.5 from-primary-600 via-primary-500 to-primary-400",
  purple: "min-h-60 from-violet-600 via-violet-500 to-purple-400",
};

type Props = {
  title: string;
  subtitle: string;
  icon: ReactNode;
  color?: keyof typeof colors;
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
  parents = [],
  breadcrumbLabel = title,
}: Props) {
  const links = [{ label: "Home", href: ROUTES.home }, ...parents];

  return (
    <section
      className={`flex items-center bg-linear-to-br py-8 text-white ${colors[color]}`}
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
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <div className="mt-6 flex items-center gap-5">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-lg ring-1 ring-white/30">
            {icon}
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight wrap-break-word sm:text-4xl">
              {title}
            </h1>
            <p className="mt-1 text-white/90">{subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
