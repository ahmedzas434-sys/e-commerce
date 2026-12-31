import {
  IconCash,
  IconChevronDown,
  IconCreditCard,
  IconMapPin,
} from "@tabler/icons-react";
import Link from "next/link";
import type { Order } from "@/shared/types/order";
import { formatPrice } from "@/shared/utils/price";
import { ROUTES } from "@/shared/utils/routes";
import OrderBadge from "./OrderBadge";
import OrderImage from "./OrderImage";

const MAX_IMAGES = 4;

/** The boxes of a closed card. OrderCardSkeleton uses them too. */
export const orderCard = {
  card: "rounded-2xl border border-gray-100 bg-white shadow-sm",
  content: "p-4 sm:p-6",
  top: "flex items-start justify-between gap-3",
  badges: "mt-4 flex flex-wrap items-center gap-2 text-sm",
  bottom: "mt-4 flex flex-wrap items-end justify-between gap-4",
  images: "flex items-center gap-2",
};

/** formatDate("2026-12-30T23:44:38.363Z") gives "31 Dec 2026, 1:44 am". */
function formatDate(date: string) {
  return new Date(date).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

type Props = { order: Order };

/** A native <details>: the browser opens it, also with the keyboard. */
export default function OrderCard({ order }: Props) {
  const { cartItems, shippingAddress, isPaid, isDelivered } = order;
  const isCard = order.paymentMethodType === "card";
  const count = cartItems.reduce((sum, item) => sum + item.count, 0);
  const hiddenImages = cartItems.length - MAX_IMAGES;

  return (
    <details className={`group ${orderCard.card}`}>
      <summary
        className={`hover:bg-soft block cursor-pointer list-none rounded-2xl transition-colors [&::-webkit-details-marker]:hidden ${orderCard.content}`}
      >
        <div className={orderCard.top}>
          <div>
            <h2 className="text-navy text-lg font-bold">Order #{order.id}</h2>
            <p className="text-muted text-sm">
              <time dateTime={order.createdAt}>
                {formatDate(order.createdAt)}
              </time>
            </p>
          </div>
          <IconChevronDown
            size={24}
            aria-hidden
            className="text-muted shrink-0 transition-transform group-open:rotate-180"
          />
        </div>

        <div className={orderCard.badges}>
          <p className="mr-2 flex items-center gap-2">
            {isCard ? <IconCreditCard size={18} /> : <IconCash size={18} />}
            {isCard ? "Card" : "Cash on Delivery"}
          </p>
          <OrderBadge isDone={isPaid} text={isPaid ? "Paid" : "Not paid"} />
          <OrderBadge
            isDone={isDelivered}
            text={isDelivered ? "Delivered" : "Processing"}
          />
        </div>

        <div className={orderCard.bottom}>
          <div className={orderCard.images}>
            {cartItems.slice(0, MAX_IMAGES).map(({ _id, product }) => (
              <OrderImage key={_id} src={product?.imageCover} />
            ))}
            {hiddenImages > 0 && (
              <span className="text-muted text-sm font-medium">
                +{hiddenImages}
              </span>
            )}
          </div>
          <p className="ml-auto text-right">
            <span className="text-muted block text-sm">
              {count} {count === 1 ? "item" : "items"}
            </span>
            <span className="text-navy text-xl font-bold">
              {formatPrice(order.totalOrderPrice)}
            </span>
          </p>
        </div>
      </summary>

      <div className="border-line mx-4 border-t py-4 sm:mx-6 sm:py-6">
        <h3 className="text-navy font-semibold">Products</h3>
        <ul className="mt-3 space-y-4">
          {cartItems.map(({ _id, count, price, product }) => (
            <li key={_id} className="flex items-center gap-3">
              <OrderImage src={product?.imageCover} />
              <div className="min-w-0 grow text-sm">
                {product ? (
                  <Link
                    href={ROUTES.product(product._id)}
                    className="text-navy hover:text-primary-600 font-medium wrap-break-word"
                  >
                    {product.title}
                  </Link>
                ) : (
                  <p className="text-muted">
                    This product is no longer in our store
                  </p>
                )}
                <p className="text-muted">
                  {count} × {formatPrice(price)}
                </p>
              </div>
              <p className="text-navy shrink-0 text-sm font-semibold">
                {formatPrice(price * count)}
              </p>
            </li>
          ))}
        </ul>

        {shippingAddress && (
          <>
            <h3 className="text-navy mt-6 font-semibold">Shipping Address</h3>
            <div className="mt-3 flex gap-2 text-sm">
              <IconMapPin size={20} className="text-primary-600 shrink-0" />
              <p className="min-w-0 wrap-break-word">
                {shippingAddress.details}, {shippingAddress.city}
                <br />
                {shippingAddress.phone}
              </p>
            </div>
          </>
        )}
      </div>
    </details>
  );
}
