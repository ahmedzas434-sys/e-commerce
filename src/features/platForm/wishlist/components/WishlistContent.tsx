import { IconHeartFilled } from "@tabler/icons-react";
import Link from "next/link";
import ProductCard from "@/shared/components/ui/ProductCard";
import type { Product } from "@/shared/types/product";
import { ROUTES } from "@/shared/utils/routes";

type Props = { products: Product[] };

export default function WishlistContent({ products }: Props) {
  return (
    <main className="bg-page min-h-screen">
      <div className="border-b border-gray-100 bg-white">
        <div className="container py-8">
          <nav aria-label="Breadcrumb" className="text-muted text-sm">
            <ol className="flex gap-2">
              <li>
                <Link href={ROUTES.home} className="hover:text-primary-600">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-navy font-medium">
                Wishlist
              </li>
            </ol>
          </nav>

          <div className="mt-4 flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <IconHeartFilled size={24} />
            </span>
            <div>
              <h1 className="text-navy text-2xl font-bold">My Wishlist</h1>
              <p role="status" className="text-muted text-sm">
                {products.length} {products.length === 1 ? "item" : "items"}{" "}
                saved
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* The heart of a card removes it from here, like on every page. */}
      <div className="container grid grid-cols-2 gap-3 py-8 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </main>
  );
}
