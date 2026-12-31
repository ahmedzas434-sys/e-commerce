import {
  IconClockFilled,
  IconCookieFilled,
  IconDatabaseFilled,
  IconHeadsetFilled,
  IconLockFilled,
  IconShare,
  IconUserCheck,
  IconUserShield,
} from "@tabler/icons-react";
import Link from "next/link";
import { ROUTES } from "@/shared/utils/routes";
import type { Article } from "../components/ArticleCard";

const link = "text-primary-700 font-medium underline";
const label = "text-navy font-semibold";

export const privacyArticles: Article[] = [
  {
    icon: <IconDatabaseFilled size={24} />,
    title: "Information We Collect",
    points: [
      <>
        <strong className={label}>Account:</strong> your name, email, phone
        number and password, when you sign up.
      </>,
      <>
        <strong className={label}>Delivery:</strong> the address, city and phone
        number that you type for an order or save in your profile.
      </>,
      <>
        <strong className={label}>Shopping:</strong> your cart, your wishlist
        and your orders.
      </>,
      <>
        <strong className={label}>Cards:</strong> we never see your card number.
        You type it on Stripe&apos;s page, not here.
      </>,
    ],
  },
  {
    icon: <IconUserShield size={24} />,
    title: "How We Use Your Information",
    points: [
      "To sign you in and show your name.",
      "To keep your cart and wishlist for your next visit.",
      "To create your demo orders and show them to you.",
      "To send you a code by email when you forget your password.",
      "We don't use it for ads, and we don't send a newsletter.",
    ],
  },
  {
    icon: <IconLockFilled size={24} />,
    title: "Data Protection",
    points: [
      "Your login is in a cookie that scripts in the browser cannot read.",
      "Your password goes to the Route API to check it. This site does not keep a copy.",
      "The Route API is a shared practice service, so please use made-up details.",
      "No site is completely safe. Don't use a password from another account.",
    ],
  },
  {
    icon: <IconShare size={24} />,
    title: "Information Sharing",
    points: [
      <>
        <strong className={label}>Route API:</strong> it stores your account,
        addresses, cart, wishlist and orders.
      </>,
      <>
        <strong className={label}>Stripe:</strong> it runs the card payment page
        in test mode. What you type there goes to Stripe.
      </>,
      "We don't sell your information or give it to advertisers.",
    ],
  },
  {
    icon: <IconUserCheck size={24} />,
    title: "Your Rights",
    points: [
      <>
        You can see and change your name, email and phone number in{" "}
        <Link href={ROUTES.profileSettings} className={link}>
          your profile
        </Link>
        .
      </>,
      <>
        You can add, change and delete{" "}
        <Link href={ROUTES.profileAddresses} className={link}>
          your addresses
        </Link>
        .
      </>,
      "You can empty your cart and wishlist at any time.",
      "The site has no button to delete an account or an order, because the Route API gives us no request for it.",
    ],
  },
  {
    icon: <IconCookieFilled size={24} />,
    title: "Cookies",
    points: [
      "We use two cookies, and only after you sign in.",
      "The first one keeps you signed in. The second one holds your name, your email and your “Keep me signed in” choice.",
      "We have no cookies for ads or for following visitors.",
      "Stripe's payment page can use its own cookies.",
    ],
  },
  {
    icon: <IconClockFilled size={24} />,
    title: "Data Retention",
    points: [
      "With “Keep me signed in”, the cookies stay for 30 days. Without it, they go when you close the browser.",
      "Signing out deletes both cookies at once.",
      "While you reset a password, this browser tab remembers your email. It forgets it when you finish or close the tab.",
      "The Route API keeps accounts and orders. We don't decide for how long.",
    ],
  },
  {
    icon: <IconHeadsetFilled size={24} />,
    title: "Contact Us",
    points: [
      <>
        The{" "}
        <Link href={ROUTES.contact} className={link}>
          Contact page
        </Link>{" "}
        shows how a real store would answer privacy questions.
      </>,
      "Its phone number, email and address are sample details, so please don't send private information there.",
      "The contact form does not send or save what you type.",
    ],
  },
];
