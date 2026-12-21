import type { Metadata } from "next";
import { Suspense } from "react";
import { HomeView } from "@/components/app";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return (
    <Suspense>
      <HomeView />
    </Suspense>
  );
}
