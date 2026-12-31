import type { Metadata } from "next";
import AddressesScreen from "@/features/platForm/profile/screen/AddressesScreen";

export const metadata: Metadata = {
  title: "My Addresses | FreshCart",
};

export default function MyAddressesPage() {
  return <AddressesScreen />;
}
