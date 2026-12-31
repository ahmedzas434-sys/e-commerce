import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryScreen from "@/features/platForm/categories/screen/CategoryScreen";
import { getCategory } from "@/features/platForm/categories/services/getCategory";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

type Props = PageProps<"/Categories/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategory((await params).id);
  if (!category) return { title: "Page not found" };

  const { _id, name, image } = category;
  return pageMetadata({
    title: name,
    description: `Browse ${name} at FreshCart. Choose a subcategory to see its products.`,
    path: ROUTES.category(_id),
    image,
  });
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategory((await params).id);
  if (!category) notFound();

  return <CategoryScreen category={category} />;
}
