import AddressesScreen from "@/features/platForm/profile/screen/AddressesScreen";
import { pageMetadata } from "@/shared/utils/pageMetadata";
import { ROUTES } from "@/shared/utils/routes";

export const metadata = pageMetadata({
  title: "My Addresses",
  description: "Your saved delivery addresses at FreshCart.",
  path: ROUTES.profileAddresses,
  isHidden: true,
});

export default function MyAddressesPage() {
  return <AddressesScreen />;
}
