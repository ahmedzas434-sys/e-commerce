import {
  IconAppleFilled,
  IconCarrot,
  IconLeafFilled,
  IconSeedlingFilled,
} from "@tabler/icons-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { CartIcon } from "@/shared/components/layout/headerIcons";
import { ROUTES } from "@/shared/utils/routes";

// Faint pictures in the background. The ones that would touch the text on a
// small screen show only on wider screens.
const pictures = [
  { Icon: IconAppleFilled, size: 36, place: "top-[10%] left-[5%]" },
  { Icon: IconCarrot, size: 34, place: "top-[20%] left-[87%]" },
  {
    Icon: IconCarrot,
    size: 26,
    place: "top-[40%] left-[93%] hidden opacity-60 md:block",
  },
  {
    Icon: IconAppleFilled,
    size: 26,
    place: "top-[50%] left-[15%] hidden opacity-60 md:block",
  },
  {
    Icon: IconLeafFilled,
    size: 32,
    place: "top-[71%] left-[8%] hidden lg:block",
  },
  {
    Icon: IconSeedlingFilled,
    size: 40,
    place: "top-[80%] left-[82%] hidden lg:block",
  },
];

const destinations = [
  { label: "All Products", href: ROUTES.shop },
  { label: "Categories", href: ROUTES.categories },
  { label: "Brands", href: ROUTES.brands },
  { label: "Contact Us", href: ROUTES.contact },
];

/** For links and buttons in the button row of this page. */
export const statusButton = "h-15 w-full px-8 text-lg shadow-lg sm:w-auto";

type Props = {
  /** Text in the round badge, for example "404". */
  badge: string;
  title: string;
  text: string;
  /** The buttons. */
  children: ReactNode;
};

/** The look of the 404 page and of the error page. */
export default function StatusPage({ badge, title, text, children }: Props) {
  return (
    <main className="bg-page relative isolate overflow-hidden">
      {/* Only decoration, so screen readers skip it. */}
      <div aria-hidden className="text-primary-200 absolute inset-0 -z-10">
        <div className="bg-primary-100/30 absolute -top-40 -right-40 size-120 rounded-full blur-3xl" />
        <div className="bg-primary-100/30 absolute -bottom-20 -left-40 size-120 rounded-full blur-3xl" />
        {pictures.map(({ Icon, size, place }) => (
          <Icon
            key={place}
            size={size}
            fill="currentColor"
            className={`absolute ${place}`}
          />
        ))}
      </div>

      <div className="container flex flex-col items-center py-20 text-center sm:pt-32 sm:pb-28">
        <div aria-hidden>
          <div className="to-primary-50 text-primary-400 shadow-primary-600/10 relative flex h-44 w-60 items-center justify-center rounded-3xl bg-linear-to-br from-white shadow-2xl">
            <span className="opacity-80">
              <CartIcon size={92} />
            </span>
            <span className="from-primary-500 to-primary-600 absolute -top-4 -right-6 flex size-20 items-center justify-center rounded-full bg-linear-to-br text-2xl font-extrabold text-white shadow-lg ring-8 ring-white">
              {badge}
            </span>
          </div>
          {/* Two eyes and a smile. */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <span className="bg-primary-400 size-2.5 rounded-full" />
            <span className="border-primary-400 h-4 w-8 rounded-b-full border-b-3" />
            <span className="bg-primary-400 size-2.5 rounded-full" />
          </div>
        </div>

        <h1 className="text-navy mt-8 text-3xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="text-muted mt-4 max-w-md text-lg">{text}</p>

        <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:flex-row">
          {children}
        </div>

        <nav
          aria-labelledby="destinations"
          className="mt-12 w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-6 shadow-sm"
        >
          <h2
            id="destinations"
            className="text-muted text-sm tracking-wide uppercase"
          >
            Popular Destinations
          </h2>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {destinations.map(({ label, href }, index) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-colors ${
                    index === 0
                      ? "bg-primary-50 text-primary-700 hover:bg-primary-100"
                      : "text-body bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
