/** Mock data for the signed-in experience until there is a backend. */

export const user = { name: "Aarav", initials: "A", email: "aarav@example.com" };

export const stats = [
  { id: "applied", label: "Applied", value: 4, hint: "Resumes sent" },
  { id: "pending", label: "Pending", value: 2, hint: "Waiting on company" },
  { id: "prep", label: "Needs prep", value: 3, hint: "Interviews to prepare" },
  { id: "scheduled", label: "Interviews", value: 1, hint: "Scheduled" },
] as const;

export type ProfileTask = { id: string; label: string; done: boolean };

export const profileTasks: ProfileTask[] = [
  { id: "basics", label: "Basic details", done: true },
  { id: "experience", label: "Work experience", done: true },
  { id: "skills", label: "Skills", done: false },
  { id: "resume", label: "Upload your current resume", done: false },
  { id: "preferences", label: "Preferred roles and locations", done: false },
];

export const attention = [
  { id: "a1", text: "Frontend Engineer at Acme Fintech: interview Tue 23 Dec, prep not started", href: "/home" },
  { id: "a2", text: "Data Analyst at Northwind Retail: company asked for a portfolio link", href: "/notifications" },
];

export const notifications = [
  { id: "n1", title: "Interview scheduled", body: "Acme Fintech set your Frontend Engineer interview for Tue 23 Dec, 11:00 AM.", time: "2h ago", unread: true },
  { id: "n2", title: "Request from Northwind Retail", body: "They'd like a link to your portfolio for the Data Analyst role.", time: "Yesterday", unread: true },
  { id: "n3", title: "Resume sent", body: "Your tailored resume went to Initech Cloud for Backend Developer (Java).", time: "2 days ago", unread: true },
  { id: "n4", title: "Prep pack ready", body: "Your QA Automation Engineer prep pack for Globex Health is ready.", time: "3 days ago", unread: false },
];

export const recentChats = [
  { id: "c1", title: "Acme Fintech frontend prep" },
  { id: "c2", title: "Mock HR round" },
  { id: "c3", title: "Resume for Data Analyst" },
];
