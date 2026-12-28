import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryScreen from "@/features/platForm/categories/screen/CategoryScreen";
import { getCategory } from "@/features/platForm/categories/services/getCategory";

type Props = PageProps<"/Categories/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategory((await params).id);
  return { title: `${category?.name ?? "Page not found"} | FreshCart` };
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategory((await params).id);
  if (!category) notFound();

  return <CategoryScreen category={category} />;
}
