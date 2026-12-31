import ShopScreen from "@/features/platForm/shop/screen/ShopScreen";
import { readFilters } from "@/features/platForm/shop/utils/readFilters";
import ServerData from "@/shared/components/ServerData";
import { getShopLists } from "@/shared/services/serverLists";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "Shop",
  description:
    "See every product at FreshCart. Filter by category or brand and sort by price or rating.",
  path: ROUTES.shop,
});

export default async function ShopPage({ searchParams }: PageProps<"/Shop">) {
  const params = await searchParams;
  const filters = readFilters((name) => params[name]);

  return (
    <ServerData lists={await getShopLists(filters)}>
      <ShopScreen />
    </ServerData>
  );
}
