import {
  IconCreditCardFilled,
  IconMailFilled,
  IconMapPinFilled,
  IconPhoneFilled,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import logo from "@/assets/images/freshcart-logo.svg";
import { ROUTES } from "@/shared/utils/routes";
import { STORE } from "@/shared/utils/storeInfo";
import FooterCategoryLinks from "./FooterCategoryLinks";
import SocialButtons from "./SocialButtons";

const linkStyles =
  "text-sm text-gray-400 transition-colors hover:text-primary-400";
const contactLine = "flex items-center gap-3 text-sm text-gray-400";

const shopLinks = [
  { label: "All Products", href: ROUTES.shop },
  { label: "Categories", href: ROUTES.categories },
  { label: "Brands", href: ROUTES.brands },
];
const accountLinks = [
  { label: "My Account", href: ROUTES.profileSettings },
  { label: "Order History", href: ROUTES.orders },
  { label: "Wishlist", href: ROUTES.wishlist },
  { label: "Shopping Cart", href: ROUTES.cart },
  { label: "Sign In", href: ROUTES.login },
  { label: "Create Account", href: ROUTES.signUp },
];
const supportLinks = [
  { label: "Contact Us", href: ROUTES.contact },
  { label: "Help Center", href: ROUTES.contact },
  { label: "Shipping Info", href: ROUTES.contact },
  { label: "Returns & Refunds", href: ROUTES.contact },
  { label: "Track Order", href: ROUTES.orders },
];
const legalLinks = [
  { label: "Privacy Policy", href: ROUTES.privacyPolicy },
  { label: "Terms of Service", href: ROUTES.terms },
  { label: "Cookie Policy", href: ROUTES.privacyPolicy },
];

type ColumnProps = {
  title: string;
  links: { label: string; href: string }[];
  children?: ReactNode;
};

function FooterColumn({ title, links, children }: ColumnProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} className={linkStyles}>
              {label}
            </Link>
          </li>
        ))}
        {children}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy">
      <div className="container grid grid-cols-2 gap-8 py-12 md:grid-cols-4 lg:grid-cols-6">
        <div className="col-span-full lg:col-span-2 lg:pr-8">
          <Link href={ROUTES.home} className="rounded-lg bg-white px-4 py-2">
            <Image src={logo} alt="FreshCart home" />
          </Link>
          <p className="mt-6 text-sm leading-relaxed text-gray-400">
            FreshCart is your one-stop destination for quality products. From
            fashion to electronics, we bring you the best brands at competitive
            prices with a seamless shopping experience.
          </p>
          <address className="mt-6 space-y-3 not-italic">
            <p className={contactLine}>
              <IconPhoneFilled size={16} className="text-primary-500" />
              <a href={STORE.phoneLink} className={linkStyles}>
                {STORE.phone}
              </a>
            </p>
            <p className={contactLine}>
              <IconMailFilled size={16} className="text-primary-500" />
              <a href={STORE.emailLink} className={linkStyles}>
                {STORE.email}
              </a>
            </p>
            <p className={contactLine}>
              <IconMapPinFilled size={16} className="text-primary-500" />
              {STORE.address}
            </p>
          </address>
          <div className="mt-6">
            <SocialButtons />
          </div>
        </div>

        <FooterColumn title="Shop" links={shopLinks}>
          <FooterCategoryLinks className={linkStyles} />
        </FooterColumn>
        <FooterColumn title="Account" links={accountLinks} />
        <FooterColumn title="Support" links={supportLinks} />
        <FooterColumn title="Legal" links={legalLinks} />
      </div>

      <div className="border-t border-gray-800">
        <div className="container flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} FreshCart. All rights reserved.</p>
          <ul className="flex flex-wrap gap-4">
            {["Visa", "Mastercard", "PayPal"].map((name) => (
              <li key={name} className="flex items-center gap-2">
                <IconCreditCardFilled size={16} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
