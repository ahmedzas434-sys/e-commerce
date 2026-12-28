import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailsScreen from "@/features/platForm/productDetails/screen/ProductDetailsScreen";
import { getProduct } from "@/features/platForm/productDetails/services/getProduct";

type Props = PageProps<"/ProductDetails/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).id);
  return { title: `${product?.title ?? "Page not found"} | FreshCart` };
}

export default async function ProductDetailsPage({ params }: Props) {
  const product = await getProduct((await params).id);
  if (!product) notFound();

  return <ProductDetailsScreen initialProduct={product} />;
}
