"use client";

import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { productPage } from "../screen/ProductDetailsScreen";
import { gallery } from "./Gallery";
import Guarantees from "./Guarantees";
import { ProductBreadcrumbSkeleton } from "./ProductBreadcrumb";
import ProductDescription from "./ProductDescription";
import { productInfo } from "./ProductInfo";
import ProductTabs from "./ProductTabs";
import { PurchaseBoxSkeleton } from "./PurchaseBox";
import { RelatedProductsSkeleton } from "./RelatedProducts";

const THUMBNAIL_COUNT = 4;

/**
 * The product page while the product is loading. The boxes come from the real
 * components, so the page does not jump.
 */
export default function ProductSkeleton() {
  return (
    <main className={productPage.main}>
      <p role="status" className="sr-only">
        Loading product
      </p>
      <ProductBreadcrumbSkeleton />

      <div className={productPage.columns}>
        <div className={gallery.card}>
          <div className={gallery.content}>
            <Skeleton className={gallery.picture} />
            <div className={gallery.thumbnails}>
              {Array.from({ length: THUMBNAIL_COUNT }, (_, index) => (
                <Skeleton key={index} className={gallery.thumbnail} />
              ))}
            </div>
          </div>
        </div>

        <div className={productInfo.card}>
          <div className={productInfo.pills}>
            <Skeleton className="h-7 w-28 rounded-full" />
            <Skeleton className="h-7 w-20 rounded-full" />
          </div>
          <div className={productInfo.title}>
            <SkeletonText className="w-3/4" />
            {/* On a phone most names have two lines. */}
            <SkeletonText className="w-1/2 sm:hidden" />
          </div>
          <div className={productInfo.rating}>
            <Skeleton className="h-5 w-25" />
            <SkeletonText className="w-24" />
          </div>
          <div className={productInfo.price}>
            <SkeletonText className="w-40 text-3xl" />
          </div>
          <div className={`bg-gray-100 ${productInfo.stock}`}>
            <SkeletonText className="w-18" />
          </div>

          <hr className={productInfo.line} />
          <ProductDescription />
          <PurchaseBoxSkeleton />
          <hr className={productInfo.line} />
          <Guarantees />
        </div>
      </div>

      <ProductTabs />
      <RelatedProductsSkeleton />
    </main>
  );
}
