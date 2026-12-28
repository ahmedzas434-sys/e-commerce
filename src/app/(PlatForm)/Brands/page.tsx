import type { Metadata } from "next";
import BrandsScreen from "@/features/platForm/brands/screen/BrandsScreen";

export const metadata: Metadata = {
  title: "Brands | FreshCart",
};

export default function BrandsPage() {
  return <BrandsScreen />;
}
