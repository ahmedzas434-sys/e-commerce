import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailsScreen from "@/features/platForm/productDetails/screen/ProductDetailsScreen";
import { getProduct } from "@/features/platForm/productDetails/services/getProduct";
import { getShortDescription } from "@/features/platForm/productDetails/utils/getShortDescription";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

type Props = PageProps<"/ProductDetails/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).id);
  if (!product) return { title: "Page not found" };

  const { _id, title, description, imageCover } = product;
  return pageMetadata({
    title,
    description:
      getShortDescription(description) || `Buy ${title} at FreshCart.`,
    path: ROUTES.product(_id),
    image: imageCover,
  });
}

export default async function ProductDetailsPage({ params }: Props) {
  const product = await getProduct((await params).id);
  if (!product) notFound();

  return <ProductDetailsScreen initialProduct={product} />;
}
