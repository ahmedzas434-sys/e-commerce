import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import ErrorState from "@/shared/components/ui/ErrorState";
import ProductCard from "@/shared/components/ui/ProductCard";
import ProductCardSkeleton from "@/shared/components/ui/ProductCardSkeleton";
import SectionHeading from "@/shared/components/ui/SectionHeading";
import { useProducts } from "@/shared/hooks/useProducts";
import { useSlider } from "@/shared/hooks/useSlider";
import type { Product } from "@/shared/types/product";

const CARDS_ON_DESKTOP = 5;
// The space between cards is padding, so 5 cards fill the row exactly.
const row = "-mx-2 flex";
const slide = "flex w-1/2 shrink-0 px-2 *:w-full md:w-1/3 lg:w-1/5";
const arrow =
  "flex size-10 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200";

type Props = { product: Product };

export default function RelatedProducts({ product }: Props) {
  const products = useProducts({ category: product.category._id });
  const { trackRef, current, goTo, handleScroll } = useSlider();
  const related = products.data?.filter(({ _id }) => _id !== product._id);

  // Without other products in the category there is nothing to suggest.
  if (related?.length === 0) return null;

  return (
    <section aria-label="You may also like" className="mt-18">
      <div className="mb-6 flex items-center justify-between gap-4">
        <SectionHeading title="You May Also Like" />
        {related && related.length > CARDS_ON_DESKTOP && (
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous products"
              onClick={() => goTo(current - 1)}
              className={arrow}
            >
              <IconChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next products"
              onClick={() => goTo(current + 1)}
              className={arrow}
            >
              <IconChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      {products.isPending && (
        <div className={`${row} overflow-hidden`}>
          {Array.from({ length: CARDS_ON_DESKTOP }, (_, index) => (
            <div key={index} className={slide}>
              <ProductCardSkeleton />
            </div>
          ))}
        </div>
      )}

      {products.isError && !related && (
        <ErrorState
          message={products.error.message}
          onRetry={() => products.refetch()}
          isRetrying={products.isFetching}
        />
      )}

      {related && (
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className={`${row} snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto pb-1 motion-safe:scroll-smooth`}
        >
          {related.map((item) => (
            <div key={item._id} className={`${slide} snap-start`}>
              <ProductCard product={item} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
