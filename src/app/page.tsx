import HomeScreen from "@/features/platForm/home/screen/HomeScreen";

import ServerData from "@/shared/components/ServerData";
import { getHomeLists } from "@/shared/services/serverLists";

// Its title, description and link preview are the defaults of layout.tsx.
export default async function HomePage() {
  return (
    <ServerData lists={await getHomeLists()}>
      <HomeScreen />
    </ServerData>
  );
}
