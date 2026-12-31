"use client";

import {
  IconChevronRight,
  IconMapPinFilled,
  IconSettingsFilled,
} from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/shared/utils/routes";

const links = [
  {
    label: "My Addresses",
    href: ROUTES.profileAddresses,
    Icon: IconMapPinFilled,
  },
  { label: "Settings", href: ROUTES.profileSettings, Icon: IconSettingsFilled },
];

const looks = {
  open: {
    row: "bg-primary-50 text-primary-700",
    icon: "bg-primary-500 text-white",
    arrow: "text-primary-600",
  },
  closed: {
    row: "hover:bg-soft text-gray-600",
    icon: "bg-gray-100 text-gray-500",
    arrow: "text-gray-400",
  },
};

/** The card with the links between the profile pages. */
export default function ProfileMenu() {
  const pathname = usePathname();

  return (
    <nav
      aria-labelledby="profile-menu-title"
      className="rounded-2xl border border-gray-100 bg-white shadow-sm"
    >
      <h2
        id="profile-menu-title"
        className="text-navy border-b border-gray-100 p-4 font-bold"
      >
        My Account
      </h2>
      <div className="p-2">
        {links.map(({ label, href, Icon }) => {
          const isOpen = pathname === href;
          const look = isOpen ? looks.open : looks.closed;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isOpen ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-colors ${look.row}`}
            >
              <span
                className={`flex size-9 items-center justify-center rounded-lg ${look.icon}`}
              >
                <Icon size={18} />
              </span>
              {label}
              <IconChevronRight size={18} className={`ml-auto ${look.arrow}`} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
