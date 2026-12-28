import {
  IconHeadsetFilled,
  IconRotate,
  IconShieldHalfFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import { STORE } from "@/shared/utils/storeInfo";

const guarantees = [
  { title: "Free Shipping", text: STORE.freeShipping, Icon: IconTruckFilled },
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
  {
    title: "24/7 Support",
    text: "Contact us anytime",
    Icon: IconHeadsetFilled,
  },
];

export default function GuaranteeStrip() {
  return (
    <section
      aria-label="Our guarantees"
      className="border-primary-100 bg-primary-50 border-y py-6"
    >
      <ul className="container grid gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {guarantees.map(({ title, text, Icon, iconClassName }) => (
          <li key={title} className="flex items-center gap-3">
            <span className="bg-primary-100 text-primary-600 flex size-12 shrink-0 items-center justify-center rounded-xl">
              <Icon size={24} className={iconClassName} />
            </span>
            <div>
              <p className="text-navy text-sm font-semibold">{title}</p>
              <p className="text-muted text-xs">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
