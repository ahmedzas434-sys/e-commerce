import {
  IconAddressBook,
  IconHeart,
  IconPackage,
  IconSettingsFilled,
  IconUser,
  IconUserCircle,
} from "@tabler/icons-react";
import Link from "next/link";
import { useLogout } from "@/shared/hooks/useLogout";
import type { User } from "@/shared/schemas/userSchema";
import { ROUTES } from "@/shared/utils/routes";
import Dropdown from "./Dropdown";
import { SignOutIcon } from "./headerIcons";

const links = [
  { label: "My Profile", href: ROUTES.profile, Icon: IconUser },
  { label: "My Orders", href: ROUTES.orders, Icon: IconPackage },
  { label: "My Wishlist", href: ROUTES.wishlist, Icon: IconHeart },
  { label: "Addresses", href: ROUTES.profileAddresses, Icon: IconAddressBook },
  {
    label: "Settings",
    href: ROUTES.profileSettings,
    Icon: IconSettingsFilled,
  },
];

const row =
  "flex w-full items-center gap-3 px-4 py-2.5 text-sm transition-colors";

type Props = { user: User };

/** The account menu of the desktop header, for a signed-in user. */
export default function UserMenu({ user }: Props) {
  const logout = useLogout();

  return (
    <Dropdown
      buttonLabel="Account menu"
      buttonClassName="text-muted hover:text-primary-600 aria-expanded:text-primary-600 flex size-10 items-center justify-center transition-colors"
      panelClassName="right-0 mt-2 w-64 rounded-2xl border shadow-xl"
      label={<IconUserCircle size={24} />}
    >
      <div className="border-line flex items-center gap-3 border-b p-4">
        <span className="bg-primary-100 text-primary-600 flex size-10 shrink-0 items-center justify-center rounded-full">
          <IconUserCircle size={24} />
        </span>
        <div className="min-w-0">
          <p className="text-navy truncate text-sm font-semibold">
            {user.name}
          </p>
          <p className="text-muted truncate text-xs">{user.email}</p>
        </div>
      </div>

      <div className="py-2">
        {links.map(({ label, href, Icon }) => (
          <Link
            key={href}
            href={href}
            className={`${row} hover:bg-primary-50 hover:text-primary-600 text-gray-600`}
          >
            <Icon size={18} className="text-gray-400" />
            {label}
          </Link>
        ))}
      </div>

      <div className="border-line border-t py-2">
        <button
          type="button"
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
          className={`${row} text-red-600 hover:bg-red-50 disabled:opacity-60`}
        >
          <SignOutIcon size={18} />
          {logout.isPending ? "Signing out..." : "Sign Out"}
        </button>
      </div>
    </Dropdown>
  );
}
