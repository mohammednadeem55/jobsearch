"use client";

import Link from "next/link";
import { Badge, Button, Card, Icon, toast } from "@/components/ui";
import { useNotifications } from "@/data/hooks";
import { markRead } from "@/data/notifications";

export function NotificationList() {
  const items = useNotifications();
  const unreadIds = items.filter((n) => n.unread).map((n) => n.id);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-small text-ink-600">
          {unreadIds.length ? `${unreadIds.length} unread` : "You're all caught up."}
        </p>
        <Button variant="secondary" onClick={() => {
            markRead(unreadIds);
            toast("All notifications marked as read.");
          }} disabled={!unreadIds.length}>
          <Icon name="check" className="size-4" />
          Mark all as read
        </Button>
      </div>
      <ul className="space-y-3">
        {items.map((n) => (
          <li key={n.id}>
            <Link href={n.href} onClick={() => markRead([n.id])} className="group block rounded-[var(--radius-card)]">
              <Card interactive className="flex gap-4 p-4">
                <span
                  className={
                    n.unread
                      ? "mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-brand-700 text-white"
                      : "mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"
                  }
                >
                  <Icon name="bell" className="size-4" />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 group-hover:decoration-brand-700">{n.title}</h2>
                    {n.unread && <Badge>New</Badge>}
                  </div>
                  <p className="text-ink-700">{n.body}</p>
                  <p className="text-small text-ink-600">{n.time}</p>
                </div>
                <Icon name="chevron" className="mt-2 size-4 shrink-0 self-center text-ink-600 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
