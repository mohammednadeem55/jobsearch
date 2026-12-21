import type { Metadata } from "next";
import { AppPage } from "@/components/app";
import { Badge, Card } from "@/components/ui";
import { notifications } from "@/data/dashboard";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <AppPage title="Notifications" description="Updates from companies and from your prep.">
      <ul className="space-y-3">
        {notifications.map((n) => (
          <li key={n.id}>
            <Card className="space-y-1 p-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-semibold">{n.title}</h2>
                {n.unread && <Badge>New</Badge>}
              </div>
              <p className="text-ink-700">{n.body}</p>
              <p className="text-sm text-ink-600">{n.time}</p>
            </Card>
          </li>
        ))}
      </ul>
    </AppPage>
  );
}
