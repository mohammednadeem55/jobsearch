import type { Metadata } from "next";
import { AppPage } from "@/components/app";
import { NotificationList } from "@/components/notifications/NotificationList";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <AppPage title="Notifications" description="Updates from companies and from your prep. Select one to open it.">
      <NotificationList />
    </AppPage>
  );
}
