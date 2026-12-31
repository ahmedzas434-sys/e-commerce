import { IconTrashFilled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { PressButton } from "@/shared/components/motion/Press";
import { useRemoveCartItem } from "@/shared/hooks/useRemoveCartItem";
import { useUpdateCartItem } from "@/shared/hooks/useUpdateCartItem";
import type { CartItem } from "@/shared/types/cart";
import { formatPrice } from "@/shared/utils/price";
import { ROUTES } from "@/shared/utils/routes";
import QuantityStepper from "./QuantityStepper";

/** The boxes of a row. CartRowSkeleton uses them too. */
export const cartRow = {
  card: "flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:gap-6 sm:p-5",
  picture: "size-24 shrink-0 rounded-xl sm:size-32",
  details: "min-w-0 grow",
  title: "font-semibold sm:text-lg",
  category: "mt-2 inline-block rounded-full",
  price: "mt-3 text-xs",
  bottom: "mt-4 flex flex-wrap items-center justify-between gap-4",
  total: "flex w-full items-center justify-between gap-4 sm:w-auto",
  removeButton: "size-10 rounded-xl",
};

type Props = {
  item: CartItem;
  /** Some change of the cart is being saved, maybe of another row. */
  isSaving: boolean;
};

export default function CartRow({ item, isSaving }: Props) {
  const { count, price, product } = item;
  const {
    _id: productId,
    title,
    imageCover,
    category,
    quantity: stock,
  } = product;
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();
  const isThisRowSaving = updateItem.isPending || removeItem.isPending;
  const productUrl = ROUTES.product(productId);

  return (
    <div
      aria-busy={isThisRowSaving}
      className={`${cartRow.card} ${isThisRowSaving ? "motion-safe:animate-pulse" : ""}`}
    >
      {/* The title is the same link, so keyboards skip this one. */}
      <Link
        href={productUrl}
        tabIndex={-1}
        aria-hidden
        className={`relative overflow-hidden border border-gray-100 ${cartRow.picture}`}
      >
        <Image
          src={imageCover}
          alt=""
          fill
          sizes="128px"
          className="object-contain p-2"
        />
      </Link>

      <div className={cartRow.details}>
        <h2 className={`text-navy wrap-break-word ${cartRow.title}`}>
          <Link href={productUrl} className="hover:text-primary-600">
            {title}
          </Link>
        </h2>
        <p
          className={`bg-primary-50 text-primary-700 px-2.5 py-1 text-xs font-medium ${cartRow.category}`}
        >
          {category.name}
        </p>
        <p className={`text-muted ${cartRow.price}`}>
          <span className="text-primary-600 text-lg font-bold">
            {formatPrice(price)}
          </span>{" "}
          per unit
        </p>

        <div className={cartRow.bottom}>
          <div>
            <QuantityStepper
              title={title}
              count={count}
              stock={stock}
              isSaving={isSaving}
              onChange={(quantity) =>
                updateItem.mutate({ productId, quantity })
              }
            />
            {count >= stock && (
              <p className="text-muted mt-1 text-xs">
                {stock > 0 ? `Only ${stock} in stock` : "Out of stock"}
              </p>
            )}
          </div>

          <div className={cartRow.total}>
            <p className="text-navy text-xl font-bold">
              <span className="text-muted block text-xs font-normal">
                Total
              </span>
              {formatPrice(price * count)}
            </p>
            <PressButton
              type="button"
              aria-label={`Remove ${title} from cart`}
              disabled={isSaving}
              onClick={() => removeItem.mutate(productId)}
              className={`flex items-center justify-center border border-red-200 bg-red-50 text-red-500 transition-colors hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 ${cartRow.removeButton}`}
            >
              <IconTrashFilled size={18} />
            </PressButton>
          </div>
        </div>
      </div>
    </div>
  );
}
