"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Logo } from "@/components/ui";
import { SideNav } from "./SideNav";

/**
 * Signed-in layout: left navigation + page content.
 * Below md the nav becomes a drawer opened by the Menu button.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Move focus into the drawer when it opens, and back to Menu when it closes.
  useEffect(() => {
    if (open) {
      document.querySelector<HTMLElement>("#app-sidebar a")?.focus();
    } else if (wasOpen.current) {
      menuButton.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="flex h-dvh overflow-hidden bg-white">
      <aside
        id="app-sidebar"
        aria-label="Sidebar"
        className={
          open
            ? "fixed inset-y-0 left-0 z-50 w-72 border-r border-border bg-white shadow-xl"
            : "hidden w-72 shrink-0 border-r border-border bg-white md:block"
        }
      >
        <Suspense>
          <SideNav onNavigate={() => setOpen(false)} />
        </Suspense>
      </aside>
      {open && (
        <div aria-hidden="true" className="fixed inset-0 z-40 bg-ink-900/40 md:hidden" onClick={() => setOpen(false)} />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 border-b border-border px-3 md:hidden">
          <Button
            ref={menuButton}
            variant="ghost"
            aria-expanded={open}
            aria-controls="app-sidebar"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">☰</span> Menu
          </Button>
          <Logo href="/home" />
        </header>
        <div className="flex min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
