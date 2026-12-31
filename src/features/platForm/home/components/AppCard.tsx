"use client";

import { IconBrandAppleFilled, IconBrandGooglePlay } from "@tabler/icons-react";
import { toast } from "sonner";
import { PressButton } from "@/shared/components/motion/Press";

const stores = [
  { name: "App Store", text: "DOWNLOAD ON", Icon: IconBrandAppleFilled },
  { name: "Google Play", text: "GET IT ON", Icon: IconBrandGooglePlay },
];

export default function AppCard() {
  return (
    <div className="bg-navy relative self-center overflow-hidden rounded-3xl p-6 text-white sm:p-8">
      {/* The green glow in the corner. */}
      <div className="absolute -top-10 -right-10 size-40 rounded-full bg-emerald-500/20 blur-3xl" />

      <div className="relative">
        <p className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400">
          <span aria-hidden>📱</span> MOBILE APP
        </p>
        <h2 className="mt-4 text-2xl font-bold">Shop Faster on Our App</h2>
        <p className="mt-3 text-sm text-gray-400">
          Get app-exclusive deals & 15% off your first order.
        </p>

        <div className="mt-7 space-y-3">
          {stores.map(({ name, text, Icon }) => (
            <PressButton
              key={name}
              type="button"
              onClick={() => toast.info(`${name}: coming soon`)}
              className="flex w-full items-center gap-4 rounded-xl border border-white/10 bg-white/10 px-4 py-2.5 text-left transition-colors hover:bg-white/20"
            >
              <Icon size={24} />
              <span>
                <span className="block text-[10px] text-gray-400">{text}</span>
                <span className="block text-sm font-semibold">{name}</span>
              </span>
            </PressButton>
          ))}
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-2 text-sm text-gray-400">
          <span aria-hidden className="text-star">
            ★★★★★
          </span>
          4.9 • 100K+ downloads
        </p>
      </div>
    </div>
  );
}
