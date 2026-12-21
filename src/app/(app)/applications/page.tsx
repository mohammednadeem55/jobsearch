import type { Metadata } from "next";
import { Suspense } from "react";
import { AppPage } from "@/components/app";
import { ApplicationList } from "@/components/applications/ApplicationList";

export const metadata: Metadata = { title: "Applications" };

export default function ApplicationsPage() {
  return (
    <AppPage eyebrow="Workspace" icon="inbox" title="Applications" description="Every job you've applied to, and what happens next.">
      <Suspense>
        <ApplicationList />
      </Suspense>
    </AppPage>
  );
}
