import {
  IconHeadsetFilled,
  IconRotate,
  IconShieldHalfFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import { STORE } from "@/shared/utils/storeInfo";

const features = [
  {
    title: "Free Shipping",
    text: STORE.freeShipping,
    Icon: IconTruckFilled,
    color: "bg-blue-50 text-blue-500",
  },
  {
    title: "Secure Payment",
    text: "100% secure transactions",
    Icon: IconShieldHalfFilled,
    color: "bg-emerald-50 text-emerald-500",
  },
  {
    title: "Easy Returns",
    text: STORE.returns,
    Icon: IconRotate,
    color: "bg-orange-50 text-orange-500",
    // Half a turn puts the arrow at the top left, so it reads as "back".
    iconClassName: "rotate-180",
  },
  {
    title: "24/7 Support",
    text: "Dedicated support team",
    Icon: IconHeadsetFilled,
    color: "bg-purple-50 text-purple-500",
  },
];

export default function FeatureCards() {
  return (
    <ul className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {features.map(({ title, text, Icon, color, iconClassName }) => (
        <li
          key={title}
          className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm"
        >
          <span
            className={`flex size-12 shrink-0 items-center justify-center rounded-full ${color}`}
          >
            <Icon size={24} className={iconClassName} />
          </span>
          <div>
            <h2 className="text-navy text-sm font-semibold">{title}</h2>
            <p className="text-muted text-xs">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
