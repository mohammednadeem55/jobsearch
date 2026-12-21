/** Mock data for the dashboard until there is a backend. */

export type AttentionItem = { id: string; title: string; detail: string; href: string; icon: "clock" | "alert" };

export const attention: AttentionItem[] = [
  { id: "a1", title: "Prepare for Acme Fintech", detail: "Frontend Engineer interview on Tue 23 Dec. Prep not started.", href: "/applications/app-fe", icon: "clock" },
  { id: "a2", title: "Send a portfolio link", detail: "Northwind Retail asked for it for the Data Analyst role.", href: "/applications/app-da", icon: "alert" },
  { id: "a3", title: "Follow up with Oscorp Insurance", detail: "No reply on Security Analyst for 2 weeks.", href: "/applications/app-sec", icon: "alert" },
];

/** The next scheduled interview (mock). Times are India Standard Time. */
export const upcomingInterview = {
  appId: "app-fe",
  jobId: "fe-1",
  at: "2026-12-23T11:00:00+05:30",
  label: "Tue 23 Dec, 11:00 AM",
  round: "Technical round · Video call",
};
