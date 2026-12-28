import type { Metadata } from "next";
import HomeScreen from "@/features/platForm/home/screen/HomeScreen";

export const metadata: Metadata = {
  title: "FreshCart | Online Shopping",
};

export default function HomePage() {
  return <HomeScreen />;
}
