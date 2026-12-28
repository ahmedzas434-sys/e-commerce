import type { Metadata } from "next";
import CategoriesScreen from "@/features/platForm/categories/screen/CategoriesScreen";

export const metadata: Metadata = {
  title: "Categories | FreshCart",
};

export default function CategoriesPage() {
  return <CategoriesScreen />;
}
