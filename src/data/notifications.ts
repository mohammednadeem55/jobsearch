/** Mock notifications. Read state is kept in this browser. */
import { createLocalStore } from "@/lib/localStore";

export type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  href: string;
  unread: boolean; // unread until the user opens it or marks all as read
};

export const notifications: Notification[] = [
  { id: "n1", title: "Interview scheduled", body: "Acme Fintech set your Frontend Engineer interview for Tue 23 Dec, 11:00 AM.", time: "2h ago", href: "/applications/app-fe", unread: true },
  { id: "n2", title: "Request from Northwind Retail", body: "They'd like a link to your portfolio for the Data Analyst role.", time: "Yesterday", href: "/applications/app-da", unread: true },
  { id: "n3", title: "Resume sent", body: "Your tailored resume went to Initech Cloud for Backend Developer (Java).", time: "2 days ago", href: "/applications", unread: true },
  { id: "n4", title: "Prep pack ready", body: "Your QA Automation Engineer prep pack for Globex Health is ready.", time: "3 days ago", href: "/prepare/job-prep-packs#qa-1", unread: false },
];

export const readNotificationsStore = createLocalStore<string[]>(
  "jobsearch.readNotifications",
  [],
  (v) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []),
);

export function markRead(ids: string[]) {
  const current = readNotificationsStore.read();
  readNotificationsStore.write([...new Set([...current, ...ids])]);
}

export function withReadState(read: string[]) {
  return notifications.map((n) => ({ ...n, unread: n.unread && !read.includes(n.id) }));
}
