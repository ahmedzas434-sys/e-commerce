import SearchScreen from "@/features/platForm/search/screen/SearchScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Search",
  description:
    "Search all products at FreshCart by name, category, brand and price.",
  path: ROUTES.search(""),
});

export default function SearchPage() {
  return <SearchScreen />;
}
