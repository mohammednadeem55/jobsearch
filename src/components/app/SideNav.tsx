"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { buttonClasses, Icon, Logo, type IconName } from "@/components/ui";
import { cn } from "@/lib/cn";
import { recentChats } from "@/data/chats";
import { useNotifications } from "@/data/hooks";
import { clearSession, initials, useSession } from "@/lib/session";
import { features } from "@/lib/features";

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

/** Fired by "New chat" so the home chat resets even when the URL doesn't change. */
export const NEW_CHAT_EVENT = "jobsearch:new-chat";

// The current item's background is drawn by the sliding indicator, so items
// only change text colour here.
const itemClasses = (current: boolean) =>
  cn(
    "relative z-10 flex min-h-11 items-center gap-3 rounded-[var(--radius-control)] px-3 text-sm font-medium transition-colors duration-200",
    current ? "text-brand-800" : "text-ink-700 hover:bg-brand-50/70 hover:text-navy-900",
  );

const sectionHeading = "mb-1.5 px-3 text-xs font-semibold uppercase tracking-[0.08em] text-ink-600";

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
  const router = useRouter();
  const user = useSession();
  const unread = useNotifications().filter((n) => n.unread).length;
  const { container, box } = useActiveIndicator();

  function logOut() {
    clearSession();
    onNavigate?.();
    router.push("/");
  }

  return (
    <div className="flex h-full flex-col gap-5 p-4">
      <div className="px-1">
        <Logo href="/home" />
      </div>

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

      <nav aria-label="App" className="-mx-1 flex-1 overflow-y-auto px-1">
        <div ref={container} className="relative flex flex-col gap-5 pb-2">
          {box && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 rounded-[var(--radius-control)] bg-brand-50 shadow-[inset_3px_0_0_var(--color-brand-700)] transition-[top,height] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
              style={{ top: box.top, height: box.height }}
            />
          )}

          <ul className="space-y-0.5">
            {links.map((link) => {
              const current = pathname === link.href || (link.href !== "/home" && pathname.startsWith(`${link.href}/`));
              return (
                <li key={link.href}>
                  <Link href={link.href} onClick={onNavigate} aria-current={current ? "page" : undefined} className={itemClasses(current)}>
                    <Icon name={link.icon} className={cn("size-5", current ? "text-brand-700" : "text-ink-600")} />
                    <span className="flex-1">{link.label}</span>
                    {link.href === "/notifications" && unread ? (
                      <span className="min-w-6 rounded-full bg-brand-700 px-2 py-0.5 text-center text-xs font-semibold text-white">
                        {unread}
                        <span className="sr-only"> unread</span>
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div>
            <h2 className={sectionHeading}>Prepare</h2>
            <ul className="space-y-0.5">
              {features.map((f) => {
                const href = `/prepare/${f.slug}`;
                const current = pathname === href;
                return (
                  <li key={f.slug}>
                    <Link href={href} onClick={onNavigate} aria-current={current ? "page" : undefined} className={itemClasses(current)}>
                      <Icon name={featureIcons[f.slug] ?? "sparkle"} className={cn("size-5", current ? "text-brand-700" : "text-ink-600")} />
                      <span className="flex-1">{f.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className={sectionHeading}>Recent chats</h2>
            <Suspense fallback={<RecentChats onNavigate={onNavigate} active={null} />}>
              <RecentChatsWithParams onNavigate={onNavigate} />
            </Suspense>
          </div>
        </div>
      </nav>

      <div className="flex items-center gap-3 rounded-[var(--radius-card)] border border-border bg-canvas p-2.5">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-navy-800 text-sm font-semibold text-white"
        >
          {initials(user.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-navy-900">{user.name}</p>
          <p className="truncate text-xs text-ink-600">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={logOut}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-control)] px-2 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50"
        >
          <Icon name="logout" className="size-4" />
          Log out
        </button>
      </div>
    </div>
  );
}
