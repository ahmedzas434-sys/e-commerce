"use client";

import { useProduct } from "@/shared/hooks/useProduct";
import type { Product } from "@/shared/types/product";
import Gallery from "../components/Gallery";
import ProductBreadcrumb from "../components/ProductBreadcrumb";
import ProductInfo from "../components/ProductInfo";
import ProductTabs from "../components/ProductTabs";
import RelatedProducts from "../components/RelatedProducts";

/** The boxes of the page. ProductSkeleton uses them too. */
export const productPage = {
  main: "container pt-4 pb-16",
  // Each column comes in from its own side. On small screens they are below
  // each other, so there they come from below.
  columns:
    "mt-10 grid items-start gap-8 lg:grid-cols-[19.25rem_minmax(0,1fr)] max-lg:*:enter-up-6 lg:*:first:enter-from-left-6 lg:*:last:enter-from-right-6",
};

type Props = {
  /** Read by page.tsx on the server, so the page starts with its data. */
  initialProduct: Product;
};

export default function ProductDetailsScreen({ initialProduct }: Props) {
  const { data: product = initialProduct } = useProduct(
    initialProduct._id,
    initialProduct,
  );

  return (
    <main className={productPage.main}>
      <ProductBreadcrumb product={product} />
      <div className={productPage.columns}>
        <Gallery product={product} />
        <ProductInfo product={product} />
      </div>
      <ProductTabs product={product} />
      <RelatedProducts product={product} />
    </main>
  );
}
