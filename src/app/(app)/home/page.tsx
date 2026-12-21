import type { Metadata } from "next";
import { HomeView } from "@/components/app";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return <HomeView />;
}
