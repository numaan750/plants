import HomePage from "@/component/HomePage";
import { getHomeMetadata } from "@/lib/homeSeo";

export const metadata = getHomeMetadata("us");

export default function Home() {
  return <HomePage locale="us" />;
}
