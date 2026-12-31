"use client";

import {
  IconHeadsetFilled,
  IconHeart,
  IconShoppingCartFilled,
  IconX,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import logo from "@/assets/images/freshcart-logo.svg";
import { PressButton, PressLink } from "@/shared/components/motion/Press";
import { mobileMenuMotion } from "@/shared/components/motion/timings";
import Button, { buttonStyles } from "@/shared/components/ui/Button";
import { useLogout } from "@/shared/hooks/useLogout";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { uiActions } from "@/shared/store/slices/uiSlice";
import { ROUTES } from "@/shared/utils/routes";
import SearchForm from "./SearchForm";

const mainLinks = [
  { label: "Home", href: ROUTES.home },
  { label: "Shop", href: ROUTES.shop },
  { label: "Categories", href: ROUTES.categories },
  { label: "Brands", href: ROUTES.brands },
];

const row =
  "hover:bg-primary-50 hover:text-primary-600 flex items-center gap-3 rounded-xl px-4 font-medium transition-colors";
const roundIcon = "flex size-9 items-center justify-center rounded-full";

/**
 * A native <dialog>. The browser gives us the overlay, keeps the keyboard
 * inside the menu, closes on Escape and gives the focus back afterwards.
 */
export default function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);
  const user = useAppSelector((state) => state.auth.user);
  const logout = useLogout();

  const close = () => dispatch(uiActions.closeMobileMenu());

  useEffect(() => {
    if (isOpen) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Menu"
      onClose={close}
      // The panel fills the dialog, so a click on the dialog itself can only
      // come from the overlay.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className={`text-body m-0 ml-auto h-dvh max-h-none w-80 max-w-[88vw] bg-white shadow-xl backdrop:bg-black/50 ${mobileMenuMotion}`}
    >
      <div className="min-h-full">
        <div className="border-line flex items-center justify-between border-b p-4">
          <Link href={ROUTES.home} onClick={close}>
            <Image src={logo} alt="FreshCart home" />
          </Link>
          <PressButton
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="flex size-9 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
          >
            <IconX size={20} />
          </PressButton>
        </div>

        <div className="border-line border-b p-4">
          <SearchForm
            shape="box"
            placeholder="Search products..."
            onSearch={close}
          />
        </div>

        <div className="divide-line divide-y px-4">
          <nav aria-label="Mobile" className="py-3">
            {mainLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                className={`${row} h-13`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="py-3">
            <Link
              href={ROUTES.wishlist}
              onClick={close}
              className={`${row} h-16`}
            >
              <span className={`${roundIcon} bg-red-50 text-red-500`}>
                <IconHeart size={20} />
              </span>
              Wishlist
            </Link>
            <Link href={ROUTES.cart} onClick={close} className={`${row} h-16`}>
              <span className={`${roundIcon} bg-primary-50 text-primary-600`}>
                <IconShoppingCartFilled size={20} />
              </span>
              Cart
            </Link>
          </div>

          <div className="py-6">
            {user ? (
              <>
                <p className="text-navy truncate px-4 pb-2 font-semibold">
                  {user.name}
                </p>
                <Link
                  href={ROUTES.profileSettings}
                  onClick={close}
                  className={`${row} h-12`}
                >
                  Profile
                </Link>
                <Link
                  href={ROUTES.orders}
                  onClick={close}
                  className={`${row} h-12`}
                >
                  My Orders
                </Link>
                <Button
                  variant="outline"
                  isLoading={logout.isPending}
                  loadingText="Signing out..."
                  onClick={() => logout.mutate(undefined, { onSettled: close })}
                  className="mt-3 w-full"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <PressLink
                  href={ROUTES.login}
                  onClick={close}
                  className={buttonStyles()}
                >
                  Sign In
                </PressLink>
                <PressLink
                  href={ROUTES.signUp}
                  onClick={close}
                  className="border-primary-600 text-primary-600 hover:bg-primary-50 flex items-center justify-center rounded-xl border-2 font-semibold transition-colors"
                >
                  Sign Up
                </PressLink>
              </div>
            )}

            <Link
              href={ROUTES.contact}
              onClick={close}
              className="border-line bg-soft mt-6 flex items-center gap-3 rounded-xl border p-4 text-sm"
            >
              <span className="bg-primary-100 text-primary-600 flex size-10 items-center justify-center rounded-full">
                <IconHeadsetFilled size={20} />
              </span>
              <span>
                <span className="text-navy block font-semibold">
                  Need Help?
                </span>
                <span className="text-primary-600 block">Contact Support</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
