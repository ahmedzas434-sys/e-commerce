import {
  IconRotate,
  IconShieldHalfFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import Link from "next/link";
import StarRating from "@/shared/components/ui/StarRating";
import type { Product } from "@/shared/types/product";
import { formatPrice, getPrice } from "@/shared/utils/price";
import { ROUTES } from "@/shared/utils/routes";
import { STORE } from "@/shared/utils/storeInfo";
import ProductDescription from "./ProductDescription";
import PurchaseBox from "./PurchaseBox";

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

const pill = "rounded-full px-3 py-1.5 text-xs font-medium transition-colors";

type Props = { product: Product };

export default function ProductInfo({ product }: Props) {
  const { title, category, brand, ratingsAverage, ratingsQuantity } = product;
  const { current, old, percentOff } = getPrice(product);
  const isInStock = product.quantity > 0;

  return (
    <section
      aria-label="Product information"
      className="border-line min-w-0 rounded-xl border bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap gap-2">
        <Link
          href={ROUTES.shopWith({ category: category._id })}
          className={`bg-primary-50 text-primary-700 hover:bg-primary-100 ${pill}`}
        >
          {category.name}
        </Link>
        <Link
          href={ROUTES.shopWith({ brand: brand._id })}
          className={`bg-gray-100 hover:bg-gray-200 ${pill}`}
        >
          {brand.name}
        </Link>
      </div>

      <h1 className="text-navy mt-3 text-2xl font-bold wrap-break-word sm:text-3xl">
        {title}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 text-sm">
        <StarRating rating={ratingsAverage} />
        {ratingsAverage} ({ratingsQuantity}{" "}
        {ratingsQuantity === 1 ? "review" : "reviews"})
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-navy text-3xl font-bold">{formatPrice(current)}</p>
        {old !== null && (
          <>
            <del className="text-muted text-lg">{formatPrice(old)}</del>
            <p className="bg-sale rounded-full px-3 py-1 text-sm font-medium text-white">
              Save {percentOff}%
            </p>
          </>
        )}
      </div>

      <p
        className={`mt-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${isInStock ? "bg-primary-50 text-primary-700" : "bg-red-50 text-red-700"}`}
      >
        <span
          aria-hidden
          className={`size-2 rounded-full ${isInStock ? "bg-primary-500" : "bg-red-500"}`}
        />
        {isInStock ? "In Stock" : "Out of Stock"}
      </p>

      <hr className="border-line my-6" />
      <ProductDescription text={product.description} />

      <PurchaseBox product={product} />

      <hr className="border-line my-6" />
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
    </section>
  );
}
