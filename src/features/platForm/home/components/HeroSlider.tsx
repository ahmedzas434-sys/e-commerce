"use client";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import heroImage from "@/assets/images/home-slider-1.png";
import { useSlider } from "@/shared/hooks/useSlider";
import { ROUTES } from "@/shared/utils/routes";

const slides = [
  {
    title: "Fresh Products Delivered to your Door",
    text: "Get 20% off your first order",
    first: { label: "Shop Now", href: ROUTES.shop },
    second: { label: "View Deals", href: ROUTES.shop },
  },
  {
    title: "Premium Quality Guaranteed",
    text: "Fresh from farm to your table",
    first: { label: "Shop Now", href: ROUTES.shop },
    second: {
      label: "Learn More",
      // Only screen readers and search engines get this part.
      hiddenText: "on the Contact page",
      href: ROUTES.contact,
    },
  },
  {
    title: "Fast & Free Delivery",
    text: "Same day delivery available",
    first: { label: "Order Now", href: ROUTES.shop },
    second: { label: "Delivery Info", href: ROUTES.contact },
  },
];

const AUTOPLAY_MS = 5000;

const arrow =
  "absolute top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary-600 shadow-lg transition-colors hover:bg-white focus-visible:outline-white md:flex";
const slideLink =
  "rounded-lg border-2 px-6 py-2 font-semibold transition-colors focus-visible:outline-white";

export default function HeroSlider() {
  const { trackRef, current, goTo, handleScroll, setIsPaused } =
    useSlider(AUTOPLAY_MS);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Offers"
      className="relative"
      // Nobody should lose a slide they are reading or about to click. A tap
      // also sends "enter", but only a mouse can stay over the slider.
      onPointerEnter={(event) => setIsPaused(event.pointerType === "mouse")}
      onPointerLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex h-100 snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overflow-y-hidden motion-safe:scroll-smooth"
      >
        {slides.map(({ title, text, first, second }, index) => (
          <div
            key={title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            // Keyboards and screen readers reach only the slide on screen.
            inert={index !== current}
            className="bg-primary-600 relative w-full shrink-0 snap-start snap-always"
          >
            <Image
              src={heroImage}
              alt=""
              fill
              sizes="100vw"
              preload={index === 0}
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center bg-linear-to-r from-green-500/90 to-green-500/50">
              {/* The wide padding keeps the text clear of the arrows. */}
              <div className="mx-auto w-full max-w-7xl px-8 text-white md:px-20">
                <h2 className="max-w-96 text-3xl font-bold">{title}</h2>
                <p className="mt-4">{text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href={first.href}
                    className={`text-primary-600 hover:bg-primary-50 border-white bg-white ${slideLink}`}
                  >
                    {first.label}
                  </Link>
                  <Link
                    href={second.href}
                    className={`border-white/50 hover:bg-white/20 ${slideLink}`}
                  >
                    {second.label}
                    {second.hiddenText && (
                      <span className="sr-only"> {second.hiddenText}</span>
                    )}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => goTo(current - 1)}
        className={`left-4 ${arrow}`}
      >
        <IconChevronLeft size={24} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => goTo(current + 1)}
        className={`right-4 ${arrow}`}
      >
        <IconChevronRight size={24} />
      </button>

      <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2">
        {slides.map(({ title }, index) => (
          // The dot is small, but the button around it is 24px wide or more.
          <button
            key={title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current}
            onClick={() => goTo(index)}
            className="px-1.5 py-3 focus-visible:outline-white"
          >
            <span
              className={`block h-3 rounded-full transition-all ${index === current ? "w-8 bg-white" : "w-3 bg-white/50"}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
