import {
  IconBoltFilled,
  IconHeart,
  IconHeartFilled,
  IconMinus,
  IconPlus,
  IconShare,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CartIcon } from "@/shared/components/layout/headerIcons";
import Button from "@/shared/components/ui/Button";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { useAddToCart } from "@/shared/hooks/useAddToCart";
import { useToggleWishlist } from "@/shared/hooks/useToggleWishlist";
import type { Product } from "@/shared/types/product";
import { formatPrice, getPrice } from "@/shared/utils/price";
import { ROUTES } from "@/shared/utils/routes";

/** The boxes of this part. */
const box = {
  section: "mt-6",
  label: "mb-2 inline-block text-sm font-medium",
  quantity: "flex flex-wrap items-center gap-4",
  total:
    "bg-soft mt-6 flex flex-wrap items-center justify-between gap-x-4 rounded-lg p-4",
  mainButtons: "mt-6 grid gap-3 sm:grid-cols-2",
  otherButtons: "mt-6 flex gap-3",
};
const cartButton = "shadow-primary-600/25 h-13 shadow-lg";
const wishlistButton = "h-13 grow";

/** The same part while the product is loading. The buttons don't work yet. */
export function PurchaseBoxSkeleton() {
  return (
    <div className={box.section}>
      <p className={box.label}>Quantity</p>
      <div className={box.quantity}>
        <Skeleton className="h-13 w-41" />
        <SkeletonText className="w-24 text-sm" />
      </div>
      <div className={box.total}>
        <p>Total Price:</p>
        <SkeletonText className="w-32 text-2xl" />
      </div>
      <div className={box.mainButtons}>
        <Button disabled className={cartButton}>
          <CartIcon size={20} />
          Add to Cart
        </Button>
        <Button disabled variant="navy" className="h-13">
          <IconBoltFilled size={20} />
          Buy Now
        </Button>
      </div>
      <div className={box.otherButtons}>
        <Button disabled variant="outline" className={wishlistButton}>
          <IconHeart size={20} />
          Add to Wishlist
        </Button>
        <Button
          disabled
          variant="outline"
          aria-label="Share this product"
          className="h-13"
        >
          <IconShare size={20} />
        </Button>
      </div>
    </div>
  );
}

const stepButton =
  "hover:text-primary-600 flex h-12 w-12 items-center justify-center transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/** Opens the share menu of the device, or copies the link without one. */
async function shareProduct(title: string) {
  const url = window.location.href;

  try {
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied.");
    }
  } catch (error) {
    // The user closed the share menu. That is not a problem.
    if (error instanceof DOMException && error.name === "AbortError") return;
    toast.error("We couldn't share this product.");
  }
}

type Props = { product: Product };

export default function PurchaseBox({ product }: Props) {
  const { title, quantity: stock } = product;
  const router = useRouter();
  const { addToCart, isAdding } = useAddToCart(product._id);
  const { isSaved, toggle } = useToggleWishlist(product);
  // The text of the input, so the user can empty it while typing.
  const [quantityText, setQuantityText] = useState("1");

  const isInStock = stock > 0;
  const quantity = Math.min(Math.max(Number(quantityText), 1), stock);
  const total = getPrice(product).current * quantity;

  function buyNow() {
    // Opens the cart only after the product is really in it.
    addToCart(quantity, () => router.push(ROUTES.cart));
  }

  return (
    <div className={box.section}>
      {isInStock && (
        <>
          <label htmlFor="quantity" className={box.label}>
            Quantity
          </label>
          <div className={box.quantity}>
            <div className="flex rounded-lg border-2 border-gray-200">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantityText(String(quantity - 1))}
                className={stepButton}
              >
                <IconMinus size={20} />
              </button>
              <input
                id="quantity"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={quantityText}
                onChange={(event) =>
                  setQuantityText(event.target.value.replace(/\D/g, ""))
                }
                // Shows the number we really use, between 1 and the stock.
                onBlur={() => setQuantityText(String(quantity))}
                className="text-navy w-16 text-center text-lg font-medium"
              />
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= stock}
                onClick={() => setQuantityText(String(quantity + 1))}
                className={stepButton}
              >
                <IconPlus size={20} />
              </button>
            </div>
            <p className="text-muted text-sm">{stock} available</p>
          </div>

          <div className={box.total}>
            <p>Total Price:</p>
            <p
              aria-live="polite"
              className="text-primary-600 text-2xl font-bold"
            >
              {formatPrice(total, 2)}
            </p>
          </div>
        </>
      )}

      <div className={box.mainButtons}>
        <Button
          disabled={!isInStock || isAdding}
          aria-busy={isAdding}
          onClick={() => addToCart(quantity)}
          className={cartButton}
        >
          <CartIcon size={20} />
          {isAdding ? "Adding..." : "Add to Cart"}
        </Button>
        <Button
          variant="navy"
          disabled={!isInStock || isAdding}
          onClick={buyNow}
          className="h-13"
        >
          <IconBoltFilled size={20} />
          Buy Now
        </Button>
      </div>
      <div className={box.otherButtons}>
        <Button variant="outline" onClick={toggle} className={wishlistButton}>
          {isSaved ? (
            <IconHeartFilled size={20} className="text-red-500" />
          ) : (
            <IconHeart size={20} />
          )}
          {isSaved ? "Remove from Wishlist" : "Add to Wishlist"}
        </Button>
        <Button
          variant="outline"
          aria-label="Share this product"
          onClick={() => shareProduct(title)}
          className="h-13"
        >
          <IconShare size={20} />
        </Button>
      </div>
    </div>
  );
}
