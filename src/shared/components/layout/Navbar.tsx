"use client";

import {
  IconHeadsetFilled,
  IconHeart,
  IconMenu2,
  IconShoppingCartFilled,
  IconUser,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/freshcart-logo.svg";
import { PressButton, PressLink } from "@/shared/components/motion/Press";
import { useCart } from "@/shared/hooks/useCart";
import { useWishlist } from "@/shared/hooks/useWishlist";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { uiActions } from "@/shared/store/slices/uiSlice";
import { getCartCount } from "@/shared/utils/getCartCount";
import { ROUTES } from "@/shared/utils/routes";
import CategoriesMenu from "./CategoriesMenu";
import { CartIcon } from "./headerIcons";
import IconLinkWithCount from "./IconLinkWithCount";
import MobileMenu from "./MobileMenu";
import SearchForm from "./SearchForm";
import UserMenu from "./UserMenu";

const navLink = "hover:text-primary-600 font-medium transition-colors";
const greenPill =
  "bg-primary-600 hover:bg-primary-700 flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white shadow-sm transition-colors";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const isMenuOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);
  const cart = useCart();
  const wishlist = useWishlist();

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div
        className={`container flex h-16 items-center gap-6 lg:h-18 ${user ? "xl:gap-8" : ""}`}
      >
        <Link href={ROUTES.home} className="shrink-0">
          <Image
            src={logo}
            alt="FreshCart home"
            loading="eager"
            className="w-30 sm:w-40"
          />
        </Link>

        <div className="ml-2 hidden min-w-0 flex-1 lg:block">
          <SearchForm
            shape="pill"
            placeholder="Search for products, brands and more..."
          />
        </div>

        <nav
          aria-label="Main"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          <Link href={ROUTES.home} className={navLink}>
            Home
          </Link>
          <Link href={ROUTES.shop} className={navLink}>
            Shop
          </Link>
          <CategoriesMenu buttonClassName={navLink} />
          <Link href={ROUTES.brands} className={navLink}>
            Brands
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-3 lg:ml-0">
          <Link
            href={ROUTES.contact}
            className="border-line group hidden items-center gap-2 border-r pr-3 xl:flex"
          >
            <span className="bg-primary-50 text-primary-600 flex size-10 items-center justify-center rounded-full">
              <IconHeadsetFilled size={20} />
            </span>
            <span className="text-xs">
              <span className="text-muted block">Support</span>
              <span className="group-hover:text-primary-600 block font-semibold">
                24/7 Help
              </span>
            </span>
          </Link>

          <IconLinkWithCount
            href={ROUTES.wishlist}
            label="Wishlist"
            count={wishlist.data?.data.length}
            icon={<IconHeart size={24} />}
          />
          <IconLinkWithCount
            href={ROUTES.cart}
            label="Cart"
            count={cart.data && getCartCount(cart.data)}
            icon={
              user ? (
                <CartIcon size={24} />
              ) : (
                <IconShoppingCartFilled size={24} />
              )
            }
          />

          <div className="hidden lg:block">
            {user ? (
              <UserMenu user={user} />
            ) : (
              <PressLink href={ROUTES.login} className={greenPill}>
                <IconUser size={16} />
                Sign In
              </PressLink>
            )}
          </div>

          <PressButton
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={isMenuOpen}
            onClick={() => dispatch(uiActions.openMobileMenu())}
            className="bg-primary-600 hover:bg-primary-700 ml-1 flex size-10 items-center justify-center rounded-full text-white transition-colors lg:hidden"
          >
            <IconMenu2 size={20} />
          </PressButton>
        </div>
      </div>
      <MobileMenu />
    </header>
  );
}
