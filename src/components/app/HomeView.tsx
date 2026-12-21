"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ChatWorkspace } from "@/components/chat";
import { DashboardPanel } from "@/components/dashboard";
import { DashboardRail } from "@/components/dashboard/DashboardRail";
import { Button, Icon, Tooltip } from "@/components/ui";
import { getChat } from "@/data/chats";
import { NEW_CHAT_EVENT } from "@/lib/events";
import { setCollapsed, usePanelCollapsed } from "@/lib/panels";
import { firstName, useSession } from "@/lib/session";
import { cn } from "@/lib/cn";

/**
 * Chat in the middle, dashboard on the right. From xl up the dashboard can
 * collapse to a slim rail (remembered, ⌘.); below xl it opens as a sheet.
 */
export function HomeView() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const collapsed = usePanelCollapsed("dashboard");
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

  const hide = () => {
    if (window.matchMedia("(min-width: 1280px)").matches) setCollapsed("dashboard", true);
    else setSheetOpen(false);
  };

  return (
    <>
      <main id="main" tabIndex={-1} className="relative flex min-h-0 min-w-0 flex-1 flex-col focus:outline-none">
        <div className="flex justify-end px-4 pt-3 xl:hidden">
          <Button variant="secondary" size="sm" aria-expanded={sheetOpen} aria-controls="dashboard" onClick={() => setSheetOpen((v) => !v)}>
            <Icon name="panelRight" className="size-4" />
            {sheetOpen ? "Hide dashboard" : "Show dashboard"}
          </Button>
        </div>
        <ChatWorkspace key={`${saved?.id ?? "new"}-${fresh}`} userName={firstName(user.name)} initialPrompt={prompt} initialMessages={saved?.messages} />
      </main>
      <aside
        id="dashboard"
        aria-label="Dashboard"
        className={cn(
          "min-h-0 shrink-0 flex-col border-border bg-white",
          // Below xl: a sheet over the chat, opened with the button above.
          sheetOpen ? "absolute inset-x-0 bottom-0 top-28 z-30 flex border-t shadow-[var(--shadow-lg)] animate-slide-in-right md:top-16" : "hidden",
          // xl and up: a column that collapses to a 56px rail.
          "xl:static xl:z-auto xl:flex xl:w-80 xl:animate-none xl:border-l xl:border-t-0 xl:shadow-none xl:[transition:width_200ms_var(--ease-out)] xl:dash-collapsed:w-14 motion-reduce:xl:transition-none",
        )}
      >
        <div className="scroll-area min-h-0 flex-1 overflow-y-auto xl:dash-collapsed:hidden">
          <DashboardPanel
            action={
              <Tooltip content="Hide dashboard (⌘.)" side="left">
                <Button size="icon-sm" variant="ghost" aria-label="Hide dashboard" aria-expanded={!collapsed || sheetOpen} aria-controls="dashboard" onClick={hide}>
                  <Icon name="panelRight" className="size-[18px]" />
                </Button>
              </Tooltip>
            }
          />
        </div>
        <div className="hidden xl:dash-collapsed:block">
          <DashboardRail onExpand={() => setCollapsed("dashboard", false)} />
        </div>
      </aside>
    </>
  );
}
