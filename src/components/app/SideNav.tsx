"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { buttonClasses, Logo } from "@/components/ui";
import { cn } from "@/lib/cn";
import { recentChats } from "@/data/chats";
import { useNotifications } from "@/data/hooks";
import { clearSession, initials, useSession } from "@/lib/session";
import { features } from "@/lib/features";

const links = [
  { href: "/home", label: "Home", icon: "🏠" },
  { href: "/notifications", label: "Notifications", icon: "🔔" },
  { href: "/applications", label: "Applications", icon: "📨" },
  { href: "/jobs", label: "Jobs", icon: "💼" },
  { href: "/profile", label: "Profile", icon: "👤" },
];

/** Fired by "New chat" so the home chat resets even when the URL doesn't change. */
export const NEW_CHAT_EVENT = "jobsearch:new-chat";

const linkClasses = (current: boolean) =>
  current
    ? "bg-brand-50 text-brand-800 shadow-[inset_3px_0_0_var(--color-brand-700)]"
    : "text-ink-700 hover:bg-surface-muted hover:text-ink-900";

/** Saved chats; the open one is marked as the current page. */
function RecentChats({ onNavigate, active }: { onNavigate?: () => void; active: string | null }) {
  return (
    <ul className="space-y-1">
      {recentChats.map((chat) => {
        const current = active === chat.id;
        return (
          <li key={chat.id}>
            <Link
              href={`/home?chat=${chat.id}`}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              className={cn(itemClasses, "font-normal", linkClasses(current))}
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

const itemClasses =
  "flex min-h-11 items-center gap-3 rounded-[var(--radius-control)] px-3 text-sm font-medium";

export function SideNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useSession();
  const unread = useNotifications().filter((n) => n.unread).length;

  function logOut() {
    clearSession();
    onNavigate?.();
    router.push("/");
  }

  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <Logo href="/home" />

      <Link
        href="/home"
        onClick={() => {
          window.dispatchEvent(new Event(NEW_CHAT_EVENT));
          onNavigate?.();
        }}
        className={buttonClasses({ className: "w-full" })}
      >
        <span aria-hidden="true">＋</span> New chat
      </Link>

      <nav aria-label="App" className="flex flex-1 flex-col gap-6 overflow-y-auto">
        <ul className="space-y-1">
          {links.map((link) => {
            const current = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    itemClasses,
                    current
                      ? "bg-brand-50 text-brand-800 shadow-[inset_3px_0_0_var(--color-brand-700)]"
                      : "text-ink-700 hover:bg-surface-muted hover:text-ink-900",
                  )}
                >
                  <span aria-hidden="true">{link.icon}</span>
                  <span className="flex-1">{link.label}</span>
                  {link.href === "/notifications" && unread ? (
                    <span className="rounded-full bg-brand-700 px-2 py-0.5 text-xs font-semibold text-white">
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
          <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-ink-600">
            Prepare
          </h2>
          <ul className="space-y-1">
            {features.map((f) => {
              const href = `/prepare/${f.slug}`;
              const current = pathname === href;
              return (
                <li key={f.slug}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      itemClasses,
                      current
                        ? "bg-brand-50 text-brand-800 shadow-[inset_3px_0_0_var(--color-brand-700)]"
                        : "text-ink-700 hover:bg-surface-muted hover:text-ink-900",
                    )}
                  >
                    <span aria-hidden="true">{f.icon}</span>
                    <span className="flex-1">{f.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-ink-600">
            Recent chats
          </h2>
          <Suspense fallback={<RecentChats onNavigate={onNavigate} active={null} />}>
            <RecentChatsWithParams onNavigate={onNavigate} />
          </Suspense>
        </div>
      </nav>

      <div className="flex items-center gap-3 border-t border-border pt-4">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-brand-100 font-semibold text-brand-800">
          {initials(user.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-ink-600">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={logOut}
          className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] px-2 text-sm text-brand-700 underline underline-offset-4 hover:bg-brand-50"
        >
          Log out
        </button>
      </div>
    </div>
  );
}
