"use client";

import {
  IconBrandFacebookFilled,
  IconBrandInstagram,
  IconBrandTwitterFilled,
  IconBrandYoutubeFilled,
} from "@tabler/icons-react";
import { toast } from "sonner";

const networks = [
  { name: "Facebook", Icon: IconBrandFacebookFilled },
  { name: "Twitter", Icon: IconBrandTwitterFilled },
  { name: "Instagram", Icon: IconBrandInstagram },
  { name: "YouTube", Icon: IconBrandYoutubeFilled },
];

export default function SocialButtons() {
  return (
    <div className="flex gap-3">
      {networks.map(({ name, Icon }) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          onClick={() => toast.info(`${name}: coming soon`)}
          className="hover:bg-primary-600 flex size-10 items-center justify-center rounded-full bg-gray-800 text-gray-400 transition-colors hover:text-white"
        >
          <Icon size={18} />
        </button>
      ))}
    </div>
  );
}
