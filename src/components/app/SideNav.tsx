"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { buttonClasses, Icon, Kbd, LogoMark, type IconName } from "@/components/ui";
import { cn } from "@/lib/cn";
import { recentChats } from "@/data/chats";
import { useNotifications } from "@/data/hooks";
import { features } from "@/lib/features";
import { NEW_CHAT_EVENT, OPEN_COMMAND_EVENT } from "@/lib/events";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { togglePanel, usePanelCollapsed } from "@/lib/panels";
import { site } from "@/lib/site";
import { UserMenu } from "./UserMenu";

const links: { href: string; label: string; icon: IconName }[] = [
  { href: "/home", label: "Home", icon: "home" },
  { href: "/notifications", label: "Notifications", icon: "bell" },
  { href: "/applications", label: "Applications", icon: "inbox" },
  { href: "/jobs", label: "Jobs", icon: "briefcase" },
  { href: "/profile", label: "Profile", icon: "user" },
];

const featureIcons: Record<string, IconName> = {
  "mock-interviews": "mic",
  "domain-knowledge": "book",
  "interview-communication": "chat",
  "job-prep-packs": "target",
  "skill-gaps": "compass",
  "resume-builder": "file",
};

export { NEW_CHAT_EVENT };

// The current item's background is drawn by the sliding indicator, so items
// only change text colour here.
const itemClasses = (current: boolean) =>
  cn(
    "relative z-10 flex min-h-9 items-center gap-2.5 whitespace-nowrap rounded-[var(--radius-control)] px-2.5 text-small font-medium transition-colors duration-150 md:sidebar-collapsed:justify-center md:sidebar-collapsed:px-0",
    current ? "text-ink-900" : "text-ink-700 hover:bg-subtle hover:text-ink-900",
  );

const sectionHeading = "caption mb-1 px-2.5 md:sidebar-collapsed:sr-only";

/** Text that is visible when the sidebar is expanded and kept for screen readers when it's an icon rail. */
const label = "md:sidebar-collapsed:sr-only";

/** Saved chats; the open one is marked as the current page. */
function RecentChats({ onNavigate, active }: { onNavigate?: () => void; active: string | null }) {
  return (
    <ul className="space-y-0.5">
      {recentChats.map((chat) => {
        const current = active === chat.id;
        return (
          <li key={chat.id}>
            <Link
              href={`/home?chat=${chat.id}`}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              className={cn(itemClasses(current), "font-normal")}
            >
              <span className="truncate">{chat.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function RecentChatsWithParams({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const chat = useSearchParams().get("chat");
  return <RecentChats onNavigate={onNavigate} active={pathname === "/home" ? chat : null} />;
}

/**
 * A pill that slides to whichever link has aria-current="page". It watches
 * the attribute, so it follows route changes and the recent-chat highlight.
 */
function useActiveIndicator() {
  const container = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ top: number; height: number } | null>(null);

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const measure = () => {
      const current = root.querySelector<HTMLElement>('a[aria-current="page"]');
      setBox(current ? { top: current.offsetTop, height: current.offsetHeight } : null);
    };
    measure();
    const observer = new MutationObserver(measure);
    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-current"] });
    window.addEventListener("resize", measure);
    // The rail collapsing or expanding moves the items without a resize event.
    const sizes = new ResizeObserver(measure);
    sizes.observe(root);
    return () => {
      sizes.disconnect();
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return { container, box };
}

export function SideNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const unread = useNotifications().filter((n) => n.unread).length;
  const { container, box } = useActiveIndicator();
  const desktop = useMediaQuery("(min-width: 768px)");
  const collapsed = usePanelCollapsed("sidebar") && desktop;
  const [tip, setTip] = useState<{ text: string; top: number } | null>(null);
  const iconClass = (current: boolean) => cn("size-4 shrink-0", current ? "text-brand-700" : "text-ink-500");

  // On the icon rail, show each item's name beside it on hover and focus.
  // It's a visual aid only: the names are already in the links as hidden text.
  function showTip(target: EventTarget) {
    const el = collapsed ? (target as Element).closest<HTMLElement>("[data-tip]") : null;
    if (!el) return setTip(null);
    const r = el.getBoundingClientRect();
    setTip({ text: el.dataset.tip!, top: r.top + r.height / 2 });
  }

  return (
    <div
      className="flex h-full flex-col gap-4 px-3 py-4"
      onPointerOver={(e) => showTip(e.target)}
      onPointerLeave={() => setTip(null)}
      onFocus={(e) => showTip(e.target)}
      onBlur={() => setTip(null)}
    >
      <div className="flex items-center justify-between gap-2 pl-1.5 md:sidebar-collapsed:flex-col md:sidebar-collapsed:pl-0">
        <Link href="/home" data-tip={site.name} className="inline-flex min-h-10 items-center gap-2.5 rounded-[var(--radius-control)] text-[1.0625rem] font-bold tracking-[-0.01em] text-ink-900">
          <LogoMark />
          <span className={label}>{site.name}</span>
        </Link>
        <button
          type="button"
          onClick={() => togglePanel("sidebar")}
          aria-expanded={!collapsed}
          aria-controls="app-sidebar"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          data-tip="Expand sidebar"
          className="hidden size-9 place-items-center rounded-[var(--radius-control)] text-ink-500 transition-colors hover:bg-subtle hover:text-ink-900 md:grid"
        >
          <Icon name="panelLeft" className="size-[18px]" />
        </button>
      </div>

      <div className="space-y-2">
        <Link
          href="/home"
          data-tip="New chat"
          onClick={() => {
            window.dispatchEvent(new Event(NEW_CHAT_EVENT));
            onNavigate?.();
          }}
          className={buttonClasses({ className: "w-full md:sidebar-collapsed:px-0" })}
        >
          <Icon name="plus" className="size-4" />
          <span className={label}>New chat</span>
        </Link>
        <button
          type="button"
          data-tip="Search (⌘K)"
          onClick={() => {
            onNavigate?.();
            window.dispatchEvent(new Event(OPEN_COMMAND_EVENT));
          }}
          className="flex min-h-9 w-full items-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] border border-border bg-white px-2.5 text-small text-ink-600 shadow-[var(--shadow-xs)] transition-colors hover:border-border-mid hover:text-ink-900 md:sidebar-collapsed:justify-center md:sidebar-collapsed:px-0"
        >
          <Icon name="search" className="size-4 shrink-0" />
          <span className={cn("flex-1 text-left", label)}>Search or jump to…</span>
          <span className="hidden gap-0.5 md:flex md:sidebar-collapsed:hidden" aria-hidden="true">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>
      </div>

      <nav aria-label="App" className="scroll-area -mx-1 min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-1">
        <div ref={container} className="relative flex flex-col gap-5 pb-2 md:sidebar-collapsed:gap-3">
          {box && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 rounded-[var(--radius-control)] bg-subtle transition-[top,height] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
              style={{ top: box.top, height: box.height }}
            />
          )}

          <div>
            <h2 className={sectionHeading}>Workspace</h2>
            <ul className="space-y-px">
              {links.map((link) => {
                const current = pathname === link.href || (link.href !== "/home" && pathname.startsWith(`${link.href}/`));
                return (
                  <li key={link.href}>
                    <Link href={link.href} data-tip={link.label} onClick={onNavigate} aria-current={current ? "page" : undefined} className={itemClasses(current)}>
                      <Icon name={link.icon} className={iconClass(current)} />
                      <span className={cn("flex-1", label)}>{link.label}</span>
                      {link.href === "/notifications" && unread ? (
                        <>
                          <span className="min-w-5 rounded-full bg-brand-700 px-1.5 text-center text-xs font-semibold leading-5 text-white md:sidebar-collapsed:sr-only">
                            {unread}
                            <span className="sr-only"> unread</span>
                          </span>
                          <span aria-hidden="true" className="absolute right-2 top-1.5 hidden size-2 rounded-full bg-brand-700 ring-2 ring-white md:sidebar-collapsed:block" />
                        </>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className={sectionHeading}>Prepare</h2>
            <div aria-hidden="true" className="mx-2 mb-3 hidden border-t border-border md:sidebar-collapsed:block" />
            <ul className="space-y-px">
              {features.map((f) => {
                const href = `/prepare/${f.slug}`;
                const current = pathname === href;
                return (
                  <li key={f.slug}>
                    <Link href={href} data-tip={f.label} onClick={onNavigate} aria-current={current ? "page" : undefined} className={itemClasses(current)}>
                      <Icon name={featureIcons[f.slug] ?? "sparkle"} className={iconClass(current)} />
                      <span className={cn("flex-1", label)}>{f.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:sidebar-collapsed:hidden">
            <h2 className={sectionHeading}>Recent</h2>
            <Suspense fallback={<RecentChats onNavigate={onNavigate} active={null} />}>
              <RecentChatsWithParams onNavigate={onNavigate} />
            </Suspense>
          </div>
        </div>
      </nav>

      <UserMenu onNavigate={onNavigate} />

      {tip && (
        <div aria-hidden="true" style={{ top: tip.top }} className="pointer-events-none fixed left-[72px] z-[70] -translate-y-1/2 whitespace-nowrap rounded-md bg-ink-900 px-2 py-1 text-xs font-medium text-white shadow-[var(--shadow-md)] animate-fade">
          {tip.text}
        </div>
      )}
    </div>
  );
}
