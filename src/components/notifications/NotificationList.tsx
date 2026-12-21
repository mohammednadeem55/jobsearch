"use client";

import Link from "next/link";
import { Badge, Button, Card } from "@/components/ui";
import { useNotifications } from "@/data/hooks";
import { markRead } from "@/data/notifications";

export function NotificationList() {
  const items = useNotifications();
  const unreadIds = items.filter((n) => n.unread).map((n) => n.id);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-ink-600">
          {unreadIds.length ? `${unreadIds.length} unread` : "You're all caught up."}
        </p>
        <Button variant="secondary" onClick={() => markRead(unreadIds)} disabled={!unreadIds.length}>
          Mark all as read
        </Button>
      </div>
      <ul className="space-y-3">
        {items.map((n) => (
          <li key={n.id}>
            <Link href={n.href} onClick={() => markRead([n.id])} className="group block rounded-[var(--radius-card)]">
              <Card className="space-y-1 p-4 group-hover:border-brand-700 group-hover:bg-brand-50">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-semibold text-brand-700 underline underline-offset-4">{n.title}</h2>
                  {n.unread && <Badge>New</Badge>}
                </div>
                <p className="text-ink-700">{n.body}</p>
                <p className="text-sm text-ink-600">{n.time}</p>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
