import {
  IconRotate,
  IconShieldHalfFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import { STORE } from "@/shared/utils/storeInfo";

const guarantees = [
  { title: "Free Delivery", text: STORE.freeShipping, Icon: IconTruckFilled },
  {
    title: "Easy Returns",
    text: STORE.returns,
    Icon: IconRotate,
    // Half a turn puts the arrow at the top left, so it reads as "back".
    iconClassName: "rotate-180",
  },
  {
    title: "Secure Payment",
    text: "100% secure checkout",
    Icon: IconShieldHalfFilled,
  },
];

/** What the store promises. The same for every product. */
export default function Guarantees() {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {guarantees.map(({ title, text, Icon, iconClassName }) => (
        <li key={title} className="flex items-center gap-3">
          <span className="bg-primary-100 text-primary-600 flex size-10 shrink-0 items-center justify-center rounded-full">
            <Icon size={20} className={iconClassName} />
          </span>
          <div>
            <p className="text-navy text-sm font-medium">{title}</p>
            <p className="text-muted text-xs">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
