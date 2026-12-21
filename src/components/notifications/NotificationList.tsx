"use client";

import Link from "next/link";
import { Button, EmptyState, Icon, StatusPill, toast } from "@/components/ui";
import { useNotifications } from "@/data/hooks";
import { markRead } from "@/data/notifications";
import { usePending } from "@/lib/usePending";

export function NotificationList() {
  const items = useNotifications();
  const unreadIds = items.filter((n) => n.unread).map((n) => n.id);
  const [marking, run] = usePending(500);

  if (!items.length) {
    return <EmptyState icon="bell" title="No notifications yet">Replies from companies and interview invites will show up here.</EmptyState>;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-small text-ink-600" aria-live="polite">
          {unreadIds.length ? `${unreadIds.length} unread` : "You're all caught up."}
        </p>
        <Button
          variant="secondary"
          size="sm"
          loading={marking}
          disabled={!unreadIds.length}
          onClick={() =>
            run(() => {
              markRead(unreadIds);
              toast("All notifications marked as read.");
            })
          }
        >
          <Icon name="check" className="size-4" />
          {marking ? "Marking…" : "Mark all as read"}
        </Button>
      </div>
      <ul className="divide-y divide-border overflow-hidden rounded-[var(--radius-card)] border border-border bg-white">
        {items.map((n, i) => (
          <li key={n.id} className="animate-enter" style={{ animationDelay: `${Math.min(i, 6) * 30}ms` }}>
            <Link
              href={n.href}
              onClick={() => markRead([n.id])}
              className="group flex gap-4 px-4 py-4 transition-colors hover:bg-canvas focus-visible:-outline-offset-3 sm:px-5"
            >
              <span className="relative mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-subtle text-ink-500">
                <Icon name="bell" className="size-4" />
                {n.unread && <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-brand-700 ring-2 ring-white" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 className={n.unread ? "text-body font-semibold text-ink-900" : "text-body font-medium text-ink-700"}>{n.title}</h2>
                  {n.unread && <StatusPill tone="brand">New</StatusPill>}
                </div>
                <p className="mt-0.5 text-small text-ink-600">{n.body}</p>
                <p className="mt-1 text-xs tabular-nums text-ink-500">{n.time}</p>
              </div>
              <Icon name="chevron" className="size-4 shrink-0 self-center text-ink-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-700" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
