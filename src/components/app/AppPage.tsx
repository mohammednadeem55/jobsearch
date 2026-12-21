import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout";

/** Scrollable <main> for signed-in pages other than the chat home. */
export function AppPage({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <main id="main" tabIndex={-1} className="flex-1 overflow-y-auto focus:outline-none">
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 animate-enter sm:px-8 sm:py-10">
        <PageHeader title={title} description={description} />
        {children}
      </div>
    </main>
  );
}
