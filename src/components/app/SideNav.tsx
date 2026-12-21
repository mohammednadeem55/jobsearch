"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { buttonClasses, Icon, Kbd, Logo, type IconName } from "@/components/ui";
import { cn } from "@/lib/cn";
import { recentChats } from "@/data/chats";
import { useNotifications } from "@/data/hooks";
import { features } from "@/lib/features";
import { NEW_CHAT_EVENT, OPEN_COMMAND_EVENT } from "@/lib/events";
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
    "relative z-10 flex min-h-9 items-center gap-2.5 rounded-[var(--radius-control)] px-2.5 text-small font-medium transition-colors duration-150",
    current ? "font-semibold text-ink-900" : "text-ink-700 hover:bg-subtle hover:text-ink-900",
  );

const sectionHeading = "caption mb-1 px-2.5";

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
    return () => {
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
  const iconClass = (current: boolean) => cn("size-4", current ? "text-brand-700" : "text-ink-500");

  return (
    <div className="flex h-full flex-col gap-4 px-3 py-4">
      <div className="flex items-center justify-between px-1.5">
        <Logo href="/home" />
      </div>

      <div className="space-y-2">
        <Link
          href="/home"
          onClick={() => {
            window.dispatchEvent(new Event(NEW_CHAT_EVENT));
            onNavigate?.();
          }}
          className={buttonClasses({ className: "w-full" })}
        >
          <Icon name="plus" className="size-4" /> New chat
        </Link>
        <button
          type="button"
          onClick={() => {
            onNavigate?.();
            window.dispatchEvent(new Event(OPEN_COMMAND_EVENT));
          }}
          className="flex min-h-9 w-full items-center gap-2 rounded-[var(--radius-control)] border border-border bg-white px-2.5 text-small text-ink-600 shadow-[var(--shadow-xs)] transition-colors hover:border-border-mid hover:text-ink-900"
        >
          <Icon name="search" className="size-4" />
          <span className="flex-1 text-left">Search or jump to…</span>
          <span className="hidden gap-0.5 md:flex" aria-hidden="true">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>
      </div>

      <nav aria-label="App" className="scroll-area -mx-1 min-h-0 flex-1 overflow-y-auto px-1">
        <div ref={container} className="relative flex flex-col gap-5 pb-2">
          {box && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 rounded-[var(--radius-control)] bg-subtle shadow-[inset_2px_0_0_var(--color-brand-700)] transition-[top,height] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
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
                    <Link href={link.href} onClick={onNavigate} aria-current={current ? "page" : undefined} className={itemClasses(current)}>
                      <Icon name={link.icon} className={iconClass(current)} />
                      <span className="flex-1">{link.label}</span>
                      {link.href === "/notifications" && unread ? (
                        <span className="min-w-5 rounded-full bg-brand-700 px-1.5 text-center text-xs font-semibold leading-5 text-white">
                          {unread}
                          <span className="sr-only"> unread</span>
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className={sectionHeading}>Prepare</h2>
            <ul className="space-y-px">
              {features.map((f) => {
                const href = `/prepare/${f.slug}`;
                const current = pathname === href;
                return (
                  <li key={f.slug}>
                    <Link href={href} onClick={onNavigate} aria-current={current ? "page" : undefined} className={itemClasses(current)}>
                      <Icon name={featureIcons[f.slug] ?? "sparkle"} className={cn("size-4", current ? "text-brand-700" : "text-ink-500")} />
                      <span className="flex-1">{f.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className={sectionHeading}>Recent</h2>
            <Suspense fallback={<RecentChats onNavigate={onNavigate} active={null} />}>
              <RecentChatsWithParams onNavigate={onNavigate} />
            </Suspense>
          </div>
        </div>
      </nav>

      <UserMenu onNavigate={onNavigate} />
    </div>
  );
}
