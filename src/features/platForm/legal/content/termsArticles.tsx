import {
  IconCreditCardFilled,
  IconHeadsetFilled,
  IconHeartHandshake,
  IconRotate,
  IconScaleFilled,
  IconTruckFilled,
  IconUserCheck,
  IconUserPlus,
} from "@tabler/icons-react";
import Link from "next/link";
import { ROUTES } from "@/shared/utils/routes";
import { STORE } from "@/shared/utils/storeInfo";
import type { Article } from "../components/ArticleCard";

const link = "text-primary-700 font-medium underline";

export const termsArticles: Article[] = [
  {
    icon: <IconHeartHandshake size={24} />,
    title: "Acceptance of Terms",
    points: [
      "FreshCart is a demo store, made to practise building websites. It is not a real shop.",
      "When you use the site, you agree to the simple rules on this page.",
      "The rules can change when the project changes. The newest text is always here.",
    ],
  },
  {
    icon: <IconUserCheck size={24} />,
    title: "User Eligibility",
    points: [
      "Anyone can look at the products, categories and brands without an account.",
      "You need an account for the cart, the wishlist and orders.",
      "If you are a child, ask a parent before you create an account.",
    ],
  },
  {
    icon: <IconUserPlus size={24} />,
    title: "Account Registration",
    points: [
      "Sign Up asks for a name, an email, an Egyptian phone number and a password.",
      "Accounts are saved in the Route API, a practice service that other student projects use too.",
      "Choose a password that you don't use on any other site, and keep it to yourself.",
      <>
        You can change your details and password in{" "}
        <Link href={ROUTES.profileSettings} className={link}>
          your profile
        </Link>
        .
      </>,
    ],
  },
  {
    icon: <IconCreditCardFilled size={24} />,
    title: "Orders and Payments",
    points: [
      "Prices are in Egyptian pounds (EGP). Products and prices are sample data from the Route API.",
      "You can choose cash on delivery or card. Both only create a demo order.",
      "Card payments open a Stripe page in test mode, so no real money is taken.",
      "Never enter a real card. Stripe has test card numbers for this.",
    ],
  },
  {
    icon: <IconTruckFilled size={24} />,
    title: "Shipping and Delivery",
    points: [
      `Shipping is free on orders over ${STORE.freeShippingFrom} EGP.`,
      "For a smaller order, the total does not include shipping.",
      "This is a demo, so no product is sent to your address.",
      <>
        You can see your orders and their status in{" "}
        <Link href={ROUTES.orders} className={link}>
          My Orders
        </Link>
        .
      </>,
    ],
  },
  {
    // Half a turn, like the same icon in the strip above the footer.
    icon: <IconRotate size={24} className="rotate-180" />,
    title: "Returns and Refunds",
    points: [
      `The store shows a ${STORE.returns}, as a real shop would.`,
      "In this demo nothing is delivered, so there is nothing to send back.",
      "No real money is taken, so there is nothing to refund.",
      "The site has no button to cancel or return an order.",
    ],
  },
  {
    icon: <IconScaleFilled size={24} />,
    title: "Limitation of Liability",
    points: [
      "The site is for learning. It can have mistakes, or stop working at any time.",
      "The Route API and Stripe are separate services. We do not control them.",
      "Accounts, carts and orders can disappear, so don't keep anything important here.",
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
        shows how a real store would let you ask a question.
      </>,
      "Its phone number, email and address are sample details, not a real office.",
      "The contact form does not send messages yet.",
    ],
  },
];
