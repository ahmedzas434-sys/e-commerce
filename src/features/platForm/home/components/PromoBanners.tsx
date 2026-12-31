import { IconArrowRight } from "@tabler/icons-react";
import { PressLink } from "@/shared/components/motion/Press";
import Reveal from "@/shared/components/motion/Reveal";
import { ROUTES } from "@/shared/utils/routes";

const banners = [
  {
    emoji: "🔥",
    label: "Deal of the Day",
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    button: "Shop Now",
    background: "from-emerald-500 to-emerald-700",
    buttonColor: "text-emerald-600",
  },
  {
    emoji: "✨",
    label: "New Arrivals",
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    button: "Explore Now",
    background: "from-orange-400 to-rose-500",
    buttonColor: "text-orange-500",
  },
];

export default function PromoBanners() {
  return (
    // The clip stops the banners from making the page wider while they wait.
    <div className="overflow-x-clip">
      <section
        aria-label="Offers of the week"
        className="container grid gap-6 py-10 md:grid-cols-2"
      >
        {banners.map((banner, index) => (
          <Reveal
            key={banner.code}
            from={index === 0 ? "left" : "right"}
            className={`relative overflow-hidden rounded-2xl bg-linear-to-br p-8 text-white ${banner.background}`}
          >
            {/* The two pale circles in the corners. */}
            <div className="absolute -top-20 -right-20 size-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-16 -left-16 size-32 rounded-full bg-white/10" />

            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm">
                <span aria-hidden>{banner.emoji}</span>
                {banner.label}
              </p>
              <h2 className="mt-3 text-3xl font-bold">{banner.title}</h2>
              <p className="mt-2 text-white/80">{banner.text}</p>
              <p className="mt-4 flex flex-wrap items-center gap-x-4">
                <span className="text-3xl font-bold">{banner.discount}</span>
                <span className="text-sm text-white/80">
                  Use code:{" "}
                  <strong className="text-white">{banner.code}</strong>
                </span>
              </p>
              <PressLink
                href={ROUTES.shop}
                className={`mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold transition-colors hover:bg-gray-100 focus-visible:outline-white ${banner.buttonColor}`}
              >
                {banner.button}
                <IconArrowRight size={20} />
              </PressLink>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
