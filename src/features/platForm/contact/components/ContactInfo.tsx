import {
  IconClockFilled,
  IconMailFilled,
  IconMapPinFilled,
  IconPhoneFilled,
} from "@tabler/icons-react";
import SocialButtons from "@/shared/components/layout/SocialButtons";
import { STORE } from "@/shared/utils/storeInfo";
import ContactCard from "./ContactCard";

const link =
  "text-primary-600 hover:text-primary-700 mt-2 text-base font-medium transition-colors";

/** The cards next to the form. */
export default function ContactInfo() {
  return (
    <div className="space-y-6">
      <ContactCard icon={<IconPhoneFilled size={20} />} title="Phone">
        <p>{STORE.phoneHours}</p>
        <a href={STORE.phoneLink} className={link}>
          {STORE.phone}
        </a>
      </ContactCard>

      <ContactCard icon={<IconMailFilled size={20} />} title="Email">
        <p>A sample address for this demo store</p>
        <a href={STORE.emailLink} className={link}>
          {STORE.email}
        </a>
      </ContactCard>

      <ContactCard icon={<IconMapPinFilled size={20} />} title="Office">
        {STORE.addressLines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </ContactCard>

      <ContactCard icon={<IconClockFilled size={20} />} title="Business Hours">
        {STORE.openingHours.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </ContactCard>

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="text-navy mb-4 font-semibold">Follow Us</h2>
        <SocialButtons look="light" />
      </section>
    </div>
  );
}
