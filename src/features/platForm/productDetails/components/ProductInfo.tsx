import Link from "next/link";
import StarRating from "@/shared/components/ui/StarRating";
import type { Product } from "@/shared/types/product";
import { formatPrice, getPrice } from "@/shared/utils/price";
import { ROUTES } from "@/shared/utils/routes";
import Guarantees from "./Guarantees";
import ProductDescription from "./ProductDescription";
import PurchaseBox from "./PurchaseBox";

const pill = "rounded-full px-3 py-1.5 text-xs font-medium transition-colors";

/** The boxes of the card. ProductSkeleton uses them too. */
export const productInfo = {
  card: "border-line min-w-0 rounded-xl border bg-white p-4 shadow-sm sm:p-6",
  pills: "flex flex-wrap gap-2",
  title: "mt-3 text-2xl font-bold sm:text-3xl",
  rating: "mt-3 flex flex-wrap items-center gap-x-3 text-sm",
  price: "mt-4 flex flex-wrap items-center gap-3",
  stock: "mt-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm",
  line: "border-line my-6",
};

type Props = { product: Product };

export default function ProductInfo({ product }: Props) {
  const { title, category, brand, ratingsAverage, ratingsQuantity } = product;
  const { current, old, percentOff } = getPrice(product);
  const isInStock = product.quantity > 0;

  return (
    <section aria-label="Product information" className={productInfo.card}>
      <div className={productInfo.pills}>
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

      <h1 className={`text-navy wrap-break-word ${productInfo.title}`}>
        {title}
      </h1>

      <div className={productInfo.rating}>
        <StarRating rating={ratingsAverage} />
        {ratingsAverage} ({ratingsQuantity}{" "}
        {ratingsQuantity === 1 ? "review" : "reviews"})
      </div>

      <div className={productInfo.price}>
        <p className="text-navy text-3xl font-bold">{formatPrice(current)}</p>
        {old !== null && (
          <del className="text-muted text-lg">{formatPrice(old)}</del>
        )}
        {/* Below 0.5% it rounds to 0, and "Save 0%" says nothing. */}
        {percentOff > 0 && (
          <p className="bg-sale rounded-full px-3 py-1 text-sm font-medium text-white">
            Save {percentOff}%
          </p>
        )}
      </div>

      <p
        className={`font-medium ${productInfo.stock} ${isInStock ? "bg-primary-50 text-primary-700" : "bg-red-50 text-red-700"}`}
      >
        <span
          aria-hidden
          className={`size-2 rounded-full ${isInStock ? "bg-primary-500" : "bg-red-500"}`}
        />
        {isInStock ? "In Stock" : "Out of Stock"}
      </p>

      <hr className={productInfo.line} />
      <ProductDescription text={product.description} />

      <PurchaseBox product={product} />

      <hr className={productInfo.line} />
      <Guarantees />
    </section>
  );
}
