"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ChatWorkspace } from "@/components/chat";
import { DashboardPanel } from "@/components/dashboard";
import { Button } from "@/components/ui";
import { getChat } from "@/data/chats";
import { firstName, useSession } from "@/lib/session";
import { NEW_CHAT_EVENT } from "./SideNav";

/**
 * Chat in the middle, dashboard on the right.
 * Below xl the dashboard is hidden behind a toggle so the chat keeps its room.
 */
export function HomeView() {
  const [showDashboard, setShowDashboard] = useState(false);
  const user = useSession();
  // /home?prompt=... (from a Prepare page) pre-fills the message box.
  const params = useSearchParams();
  const prompt = params.get("prompt") ?? undefined;
  // /home?chat=c1 opens a saved conversation from "Recent chats".
  const saved = getChat(params.get("chat"));
  // Bumped by "New chat" so the chat resets even when the URL stays /home.
  const [fresh, setFresh] = useState(0);
  useEffect(() => {
    const reset = () => setFresh((n) => n + 1);
    window.addEventListener(NEW_CHAT_EVENT, reset);
    return () => window.removeEventListener(NEW_CHAT_EVENT, reset);
  }, []);

  return (
    <>
      <main id="main" tabIndex={-1} className="relative flex min-h-0 min-w-0 flex-1 flex-col focus:outline-none">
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
        <ChatWorkspace
          key={`${saved?.id ?? "new"}-${fresh}`}
          userName={firstName(user.name)}
          initialPrompt={prompt}
          initialMessages={saved?.messages}
        />
      </main>
      <aside
        id="dashboard"
        aria-label="Dashboard"
        className={
          showDashboard
            ? "scroll-area absolute inset-x-0 bottom-0 top-28 z-30 min-h-0 overflow-y-auto border-t border-border bg-white shadow-[var(--shadow-lg)] animate-slide-in-right md:left-66 md:top-16 xl:static xl:w-80 xl:animate-none xl:border-l xl:border-t-0 xl:shadow-none"
            : "scroll-area hidden min-h-0 w-80 shrink-0 overflow-y-auto border-l border-border bg-white xl:block"
        }
      >
        <DashboardPanel />
      </aside>
    </>
  );
}
