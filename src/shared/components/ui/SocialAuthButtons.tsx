"use client";

import {
  IconBrandFacebookFilled,
  IconBrandGoogleFilled,
} from "@tabler/icons-react";
import { toast } from "sonner";
import { PressButton } from "@/shared/components/motion/Press";

const networks = [
  { name: "Google", Icon: IconBrandGoogleFilled, color: "text-red-500" },
  { name: "Facebook", Icon: IconBrandFacebookFilled, color: "text-blue-600" },
];

// The two pages show the same buttons in a different size and order.
const variants = {
  login: {
    prefix: "Continue with ",
    list: "space-y-3",
    button: "w-full gap-3 rounded-xl border-2 border-gray-200 py-3 font-medium",
    divider: "text-muted text-sm",
    dividerText: "OR CONTINUE WITH EMAIL",
  },
  signUp: {
    prefix: "",
    list: "grid grid-cols-2 gap-2",
    button: "border-line gap-2 rounded-lg border py-2 font-semibold",
    divider: "",
    dividerText: "or",
  },
};

type Props = { variant: keyof typeof variants };

/** The API has no Google or Facebook login, so these only show a message. */
export default function SocialAuthButtons({ variant }: Props) {
  const styles = variants[variant];

  return (
    <>
      <div className={styles.list}>
        {networks.map(({ name, Icon, color }) => (
          <PressButton
            key={name}
            type="button"
            onClick={() => toast.info(`${name}: coming soon`)}
            className={`hover:border-primary-300 hover:bg-primary-50 flex items-center justify-center transition-colors ${styles.button}`}
          >
            <Icon size={20} className={color} />
            {styles.prefix}
            {name}
          </PressButton>
        ))}
      </div>
      <div className={`my-6 flex items-center gap-4 ${styles.divider}`}>
        <span className="bg-line h-px grow" />
        {styles.dividerText}
        <span className="bg-line h-px grow" />
      </div>
    </>
  );
}
