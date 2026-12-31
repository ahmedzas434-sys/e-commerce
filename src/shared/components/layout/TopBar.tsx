"use client";

import {
  IconGiftFilled,
  IconMail,
  IconPhoneFilled,
  IconTruckFilled,
  IconUser,
  IconUserPlus,
} from "@tabler/icons-react";
import Link from "next/link";
import ButtonText from "@/shared/components/ui/ButtonText";
import { useLogout } from "@/shared/hooks/useLogout";
import { useAppSelector } from "@/shared/store/hooks";
import { ROUTES } from "@/shared/utils/routes";
import { STORE } from "@/shared/utils/storeInfo";
import { SignOutIcon } from "./headerIcons";

const item = "flex items-center gap-2";
const link = `${item} hover:text-primary-600 transition-colors`;

export default function TopBar() {
  const user = useAppSelector((state) => state.auth.user);
  const logout = useLogout();

  return (
    <div className="border-line text-muted hidden border-b bg-white text-sm lg:block">
      <div className="container flex h-10 items-center justify-between gap-4 whitespace-nowrap">
        <div className="flex gap-6">
          <p className={item}>
            <IconTruckFilled size={16} className="text-primary-600" />
            Free Shipping on Orders 500 EGP
          </p>
          <p className={item}>
            <IconGiftFilled size={16} className="text-primary-600" />
            New Arrivals Daily
          </p>
        </div>

        <div
          className={`flex min-w-0 items-center ${user ? "gap-2 xl:gap-4" : "gap-4"}`}
        >
          <a href={STORE.phoneLink} className={link}>
            <IconPhoneFilled size={14} />
            {STORE.phone}
          </a>
          <a href={STORE.emailLink} className={link}>
            <IconMail size={16} />
            {STORE.email}
          </a>
          <span aria-hidden className="bg-line mx-2 h-4 w-px" />

          {user ? (
            <>
              <span className={`${item} text-body max-w-48 min-w-0`}>
                <IconUser size={16} className="shrink-0" />
                <span className="truncate">{user.name}</span>
              </span>
              <button
                type="button"
                onClick={() => logout.mutate()}
                disabled={logout.isPending}
                className={`${link} text-body disabled:opacity-60`}
              >
                <ButtonText
                  isPending={logout.isPending}
                  pendingText="Signing out..."
                >
                  <SignOutIcon size={14} />
                  Sign Out
                </ButtonText>
              </button>
            </>
          ) : (
            <>
              <Link href={ROUTES.login} className={`${link} text-body`}>
                <IconUser size={16} />
                Sign In
              </Link>
              <Link href={ROUTES.signUp} className={`${link} text-body`}>
                <IconUserPlus size={16} />
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
