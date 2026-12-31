import Image from "next/image";
import { useSlider } from "@/shared/hooks/useSlider";
import type { Product } from "@/shared/types/product";

/** The boxes of the gallery. ProductSkeleton uses them too. */
export const gallery = {
  card: "border-line min-w-0 rounded-xl border bg-white p-4 shadow-sm",
  // On tablets the card is wide, so the picture needs a limit.
  content: "mx-auto max-w-sm",
  picture: "aspect-11/15 w-full shrink-0",
  thumbnails: "mt-2 flex gap-1.5 overflow-x-auto p-1",
  thumbnail: "h-28 w-20 shrink-0 rounded-lg",
};

type Props = { product: Product };

export default function Gallery({ product }: Props) {
  const { title, imageCover } = product;
  // The API repeats the cover among the images, so the cover is only needed
  // when there are no images.
  const images = product.images.length > 0 ? product.images : [imageCover];
  const { trackRef, current, goTo, handleScroll } = useSlider();

  return (
    <section aria-label="Product images" className={gallery.card}>
      <div className={gallery.content}>
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto motion-safe:scroll-smooth"
        >
          {images.map((image, index) => (
            <div
              key={image}
              className={`relative snap-start snap-always ${gallery.picture}`}
            >
              <Image
                src={image}
                alt={
                  images.length > 1
                    ? `${title}, picture ${index + 1} of ${images.length}`
                    : title
                }
                fill
                sizes="(min-width: 1024px) 280px, 384px"
                preload={index === 0}
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <div className={gallery.thumbnails}>
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`Show picture ${index + 1}`}
                aria-current={index === current}
                onClick={() => goTo(index)}
                className={`relative overflow-hidden border-3 transition-colors ${gallery.thumbnail} ${index === current ? "border-primary-600" : "hover:border-primary-200 border-transparent"}`}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
