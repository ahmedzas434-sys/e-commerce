"use client";

import {
  IconBrandFacebookFilled,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTwitterFilled,
  IconBrandYoutubeFilled,
} from "@tabler/icons-react";
import { toast } from "sonner";

const mainNetworks = [
  { name: "Facebook", Icon: IconBrandFacebookFilled },
  { name: "Twitter", Icon: IconBrandTwitterFilled },
  { name: "Instagram", Icon: IconBrandInstagram },
];

const looks = {
  /** On the dark footer. */
  dark: {
    button: "bg-gray-800 text-gray-400",
    networks: [
      ...mainNetworks,
      { name: "YouTube", Icon: IconBrandYoutubeFilled },
    ],
  },
  /** On the white card of the Contact page. */
  light: {
    button: "bg-gray-100 text-gray-500",
    networks: [...mainNetworks, { name: "LinkedIn", Icon: IconBrandLinkedin }],
  },
};

type Props = { look?: keyof typeof looks };

export default function SocialButtons({ look = "dark" }: Props) {
  const { button, networks } = looks[look];

  return (
    <div className="flex gap-3">
      {networks.map(({ name, Icon }) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          onClick={() => toast.info(`${name}: coming soon`)}
          className={`hover:bg-primary-600 flex size-10 items-center justify-center rounded-full transition-colors hover:text-white ${button}`}
        >
          <Icon size={18} />
        </button>
      ))}
    </div>
  );
}
