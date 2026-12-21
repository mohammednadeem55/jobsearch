"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Icon, Logo, Toaster } from "@/components/ui";
import { cn } from "@/lib/cn";
import { togglePanel } from "@/lib/panels";
import { CommandMenu } from "./CommandMenu";
import { ShortcutsDialog } from "./ShortcutsDialog";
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

  // ⌘/Ctrl+B toggles the sidebar, ⌘/Ctrl+. toggles the home dashboard (desktop layouts).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      if (e.key.toLowerCase() === "b") {
        e.preventDefault();
        togglePanel("sidebar");
      } else if (e.key === ".") {
        e.preventDefault();
        togglePanel("dashboard");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div data-app-shell className="fixed inset-0 flex overflow-hidden bg-white">
      {/* Below md the sidebar is a drawer that slides in; "invisible" keeps it out of the tab order when closed. */}
      <aside
        id="app-sidebar"
        aria-label="Sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-66 shrink-0 border-r border-border bg-white shadow-[var(--shadow-lg)]",
          "md:visible md:static md:z-auto md:translate-none md:overflow-hidden md:shadow-none md:[transition:width_200ms_var(--ease-out)] md:sidebar-collapsed:w-16 motion-reduce:md:transition-none",
          // Opening: visible at once (so focus can move in), then slide. Closing: slide, then hide.
          open
            ? "visible translate-x-0 [transition:transform_200ms_var(--ease-out),visibility_0s]"
            : "invisible -translate-x-full [transition:transform_200ms_var(--ease-out),visibility_0s_linear_200ms]",
        )}
      >
        <Suspense>
          <SideNav onNavigate={() => setOpen(false)} />
        </Suspense>
      </aside>
      {open && (
        <div aria-hidden="true" className="fixed inset-0 z-40 bg-ink-900/30 animate-fade md:hidden" onClick={() => setOpen(false)} />
      )}

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-white px-3 md:hidden">
          <Button
            ref={menuButton}
            variant="ghost"
            aria-expanded={open}
            aria-controls="app-sidebar"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name="menu" /> Menu
          </Button>
          <Logo href="/home" />
        </header>
        <div className="flex min-h-0 flex-1 overflow-hidden">{children}</div>
      </div>
      <Toaster />
      <CommandMenu />
      <ShortcutsDialog />
    </div>
  );
}
