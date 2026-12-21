"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChatWorkspace } from "@/components/chat";
import { DashboardPanel } from "@/components/dashboard";
import { Button } from "@/components/ui";
import { firstName, useSession } from "@/lib/session";

/**
 * Chat in the middle, dashboard on the right.
 * Below xl the dashboard is hidden behind a toggle so the chat keeps its room.
 */
export function HomeView() {
  const [showDashboard, setShowDashboard] = useState(false);
  const user = useSession();
  // /home?prompt=... (from a Prepare page) pre-fills the message box.
  const prompt = useSearchParams().get("prompt") ?? undefined;

  return (
    <>
      <main id="main" tabIndex={-1} className="relative flex min-w-0 flex-1 flex-col focus:outline-none">
        <div className="flex justify-end px-4 pt-3 xl:hidden">
          <Button
            variant="secondary"
            aria-expanded={showDashboard}
            aria-controls="dashboard"
            onClick={() => setShowDashboard((v) => !v)}
          >
            {showDashboard ? "Hide dashboard" : "Show dashboard"}
          </Button>
        </div>
        <ChatWorkspace userName={firstName(user.name)} initialPrompt={prompt} />
      </main>
      <aside
        id="dashboard"
        aria-label="Dashboard"
        className={
          showDashboard
            ? "absolute inset-x-0 bottom-0 top-28 z-30 overflow-y-auto border-t border-border bg-surface-muted shadow-xl md:left-72 md:top-16 xl:static xl:w-80 xl:shadow-none"
            : "hidden w-80 shrink-0 overflow-y-auto border-l border-border bg-surface-muted xl:block"
        }
      >
        <DashboardPanel />
      </aside>
    </>
  );
}
