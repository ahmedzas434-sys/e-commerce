import { notFound } from "next/navigation";
import { getCategory } from "@/features/platForm/categories/services/getCategory";
import { isClickInsideSite } from "@/shared/services/isClickInsideSite";

/** Gives an unknown category a real 404 status, like the layout of a product. */
export default async function CategoryLayout({
  children,
  params,
}: LayoutProps<"/Categories/[id]">) {
  if (!(await isClickInsideSite())) {
    const { id } = await params;
    // When the API is down, page.tsx fails too and error.tsx shows it.
    const category = await getCategory(id).catch(() => undefined);
    if (category === null) notFound();
  }

  return children;
}
