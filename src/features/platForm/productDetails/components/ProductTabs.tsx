import {
  IconShoppingBag,
  IconStarFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import { useState, type KeyboardEvent } from "react";
import type { Product } from "@/shared/types/product";
import DetailsPanel from "./DetailsPanel";
import ReviewList from "./ReviewList";
import ShippingPanel from "./ShippingPanel";

type Props = {
  /** Undefined while loading. Then the tabs do nothing yet. */
  product?: Product;
};

export default function ProductTabs({ product }: Props) {
  const [active, setActive] = useState(0);

  // Only the open panel is on the page, so the reviews load when needed.
  const tabs = [
    {
      label: "Product Details",
      Icon: IconShoppingBag,
      panel: <DetailsPanel product={product} />,
    },
    {
      label: product ? `Reviews (${product.ratingsQuantity})` : "Reviews",
      Icon: IconStarFilled,
      panel: product && <ReviewList product={product} />,
    },
    {
      label: "Shipping & Returns",
      Icon: IconTruckFilled,
      panel: <ShippingPanel />,
    },
  ];

  /** Tabs move with the left and right arrow keys. */
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;

    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    event.currentTarget
      .querySelectorAll<HTMLButtonElement>("[role=tab]")
      [next].focus();
  }

  return (
    <section
      aria-label="More about this product"
      className="border-line mt-14 overflow-hidden rounded-xl border bg-white shadow-sm"
    >
      <div
        role="tablist"
        aria-label="More about this product"
        onKeyDown={handleKeyDown}
        className="border-line flex overflow-x-auto border-b"
      >
        {tabs.map(({ label, Icon }, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            id={`tab-${index}`}
            aria-selected={index === active}
            aria-controls="tab-panel"
            disabled={!product}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-4 font-medium -outline-offset-2 transition-colors sm:px-6 ${index === active ? "border-primary-600 bg-primary-50 text-primary-600" : "hover:text-primary-600 border-transparent"}`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="tab-panel"
        aria-labelledby={`tab-${active}`}
        className="p-4 sm:p-6"
      >
        {tabs[active].panel}
      </div>
    </section>
  );
}
