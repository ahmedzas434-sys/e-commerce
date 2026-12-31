import { notFound } from "next/navigation";
import { getProduct } from "@/features/platForm/productDetails/services/getProduct";
import { isClickInsideSite } from "@/shared/services/isClickInsideSite";

/**
 * Gives an unknown product a real 404 status. loading.tsx makes Next.js send
 * status 200 before page.tsx knows the answer, but this file runs before it.
 */
export default async function ProductLayout({
  children,
  params,
}: LayoutProps<"/ProductDetails/[id]">) {
  // A click inside the site has no status to set. Not waiting here lets the
  // skeleton appear at once, and page.tsx still shows the 404 page if needed.
  if (!(await isClickInsideSite())) {
    const { id } = await params;
    // When the API is down, page.tsx fails too and error.tsx shows it.
    const product = await getProduct(id).catch(() => undefined);
    if (product === null) notFound();
  }

  // loading.tsx and page.tsx both show inside this box, so the columns come in
  // only once. The clip hides the few pixels that start outside the screen.
  return <div className="animate-enter-slow overflow-x-clip">{children}</div>;
}
