"use client";

import {
  IconChevronDown,
  IconHeadsetFilled,
  IconHeart,
  IconMenu2,
  IconShoppingCartFilled,
  IconUser,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/freshcart-logo.svg";
import { useCart } from "@/shared/hooks/useCart";
import { useCategories } from "@/shared/hooks/useCategories";
import { useLogout } from "@/shared/hooks/useLogout";
import { useWishlist } from "@/shared/hooks/useWishlist";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { uiActions } from "@/shared/store/slices/uiSlice";
import { ROUTES } from "@/shared/utils/routes";
import Dropdown from "./Dropdown";
import IconLinkWithCount from "./IconLinkWithCount";
import MobileMenu from "./MobileMenu";
import SearchForm from "./SearchForm";

const navLink = "hover:text-primary-600 font-medium transition-colors";
const panelItem =
  "hover:bg-primary-50 hover:text-primary-600 block w-full px-4 py-2 text-left text-sm transition-colors";
const greenPill =
  "bg-primary-600 hover:bg-primary-700 flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white shadow-sm transition-colors";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const isMenuOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);
  const categories = useCategories();
  const cart = useCart();
  const wishlist = useWishlist();
  const logout = useLogout();

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="container flex h-16 items-center gap-6 lg:h-18">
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
          <Dropdown
            buttonClassName={`${navLink} flex items-center gap-1.5`}
            panelClassName="left-0"
            label={
              <>
                Categories
                <IconChevronDown size={16} />
              </>
            }
          >
            <Link href={ROUTES.categories} className={panelItem}>
              All Categories
            </Link>
            {categories.isPending && (
              <p className="text-muted px-4 py-2 text-sm">Loading...</p>
            )}
            {categories.isError && (
              <p className="px-4 py-2 text-sm text-red-600">
                {categories.error.message}
              </p>
            )}
            {categories.data?.map(({ _id, name }) => (
              <Link key={_id} href={ROUTES.category(_id)} className={panelItem}>
                {name}
              </Link>
            ))}
          </Dropdown>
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
            count={wishlist.data?.data.length ?? 0}
            icon={<IconHeart size={24} />}
          />
          <IconLinkWithCount
            href={ROUTES.cart}
            label="Cart"
            count={cart.data?.numOfCartItems ?? 0}
            icon={<IconShoppingCartFilled size={24} />}
          />

          <div className="hidden lg:block">
            {user ? (
              <Dropdown
                buttonClassName={greenPill}
                panelClassName="right-0"
                label={
                  <>
                    <IconUser size={16} />
                    <span className="max-w-24 truncate">
                      {user.name.split(" ")[0]}
                    </span>
                    <IconChevronDown size={16} />
                  </>
                }
              >
                <Link href={ROUTES.profileSettings} className={panelItem}>
                  Profile
                </Link>
                <Link href={ROUTES.orders} className={panelItem}>
                  My Orders
                </Link>
                <button
                  type="button"
                  onClick={() => logout.mutate()}
                  disabled={logout.isPending}
                  className={`${panelItem} disabled:opacity-60`}
                >
                  {logout.isPending ? "Logging out..." : "Log out"}
                </button>
              </Dropdown>
            ) : (
              <Link href={ROUTES.login} className={greenPill}>
                <IconUser size={16} />
                Sign In
              </Link>
            )}
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={isMenuOpen}
            onClick={() => dispatch(uiActions.openMobileMenu())}
            className="bg-primary-600 hover:bg-primary-700 ml-1 flex size-10 items-center justify-center rounded-full text-white transition-colors lg:hidden"
          >
            <IconMenu2 size={20} />
          </button>
        </div>
      </div>
      <MobileMenu />
    </header>
  );
}
