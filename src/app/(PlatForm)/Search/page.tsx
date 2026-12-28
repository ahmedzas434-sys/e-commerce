import type { Metadata } from "next";
import SearchScreen from "@/features/platForm/search/screen/SearchScreen";

export const metadata: Metadata = {
  title: "Search | FreshCart",
};

export default function SearchPage() {
  return <SearchScreen />;
}
