/** Mock job applications behind the dashboard stats and /applications. */
import { createLocalStore } from "@/lib/localStore";
import { getJob, type Job } from "./jobs";

export type Stage = "pending" | "interview";

export type Application = {
  id: string;
  jobId: string;
  applied: string; // display date
  stage: Stage;
  needsPrep: boolean;
  nextStep: string;
  timeline: { date: string; label: string; detail?: string }[];
};

export const applications: Application[] = [
  {
    id: "app-fe",
    jobId: "fe-1",
    applied: "12 Dec 2026",
    stage: "interview",
    needsPrep: true,
    nextStep: "Technical interview on Tue 23 Dec, 11:00 AM. Prep not started.",
    timeline: [
      { date: "12 Dec", label: "Tailored resume sent" },
      { date: "14 Dec", label: "Resume viewed by recruiter" },
      { date: "17 Dec", label: "Shortlisted" },
      { date: "19 Dec", label: "Interview scheduled", detail: "Technical round, Tue 23 Dec, 11:00 AM, video call" },
    ],
  },
  {
    id: "app-da",
    jobId: "da-1",
    applied: "15 Dec 2026",
    stage: "pending",
    needsPrep: true,
    nextStep: "Send your portfolio link. The company asked for it yesterday.",
    timeline: [
      { date: "15 Dec", label: "Tailored resume sent" },
      { date: "18 Dec", label: "Resume viewed by recruiter" },
      { date: "20 Dec", label: "Company asked for a portfolio link", detail: "Reply with a link to 2–3 dashboards or analyses" },
    ],
  },
  {
    id: "app-be",
    jobId: "be-1",
    applied: "19 Dec 2026",
    stage: "pending",
    needsPrep: false,
    nextStep: "Waiting for the company to review your resume.",
    timeline: [{ date: "19 Dec", label: "Tailored resume sent" }],
  },
  {
    id: "app-qa",
    jobId: "qa-1",
    applied: "10 Dec 2026",
    stage: "pending",
    needsPrep: true,
    nextStep: "Your prep pack is ready. Review it before the recruiter calls.",
    timeline: [
      { date: "10 Dec", label: "Tailored resume sent" },
      { date: "13 Dec", label: "Resume viewed by recruiter" },
      { date: "18 Dec", label: "Prep pack ready" },
    ],
  },
  {
    id: "app-do",
    jobId: "do-1",
    applied: "8 Dec 2026",
    stage: "pending",
    needsPrep: false,
    nextStep: "Recruiter screening call expected this week.",
    timeline: [
      { date: "8 Dec", label: "Tailored resume sent" },
      { date: "11 Dec", label: "Resume viewed by recruiter" },
      { date: "16 Dec", label: "Recruiter said they'll call to screen" },
    ],
  },
  {
    id: "app-sec",
    jobId: "sec-1",
    applied: "5 Dec 2026",
    stage: "pending",
    needsPrep: false,
    nextStep: "No reply for 2 weeks. Consider a short follow-up email.",
    timeline: [
      { date: "5 Dec", label: "Tailored resume sent" },
      { date: "9 Dec", label: "Resume viewed by recruiter" },
    ],
  },
];

export const statuses = [
  { id: "applied", label: "Applied", hint: "Resumes sent" },
  { id: "pending", label: "Pending", hint: "Waiting on company" },
  { id: "prep", label: "Needs prep", hint: "Interviews to prepare" },
  { id: "interview", label: "Interviews", hint: "Scheduled" },
] as const;

export type StatusId = (typeof statuses)[number]["id"];

export function isStatus(value: string | null): value is StatusId {
  return statuses.some((s) => s.id === value);
}

export function matchesStatus(app: Application, status: StatusId) {
  if (status === "applied") return true;
  if (status === "prep") return app.needsPrep;
  return app.stage === status;
}

export function getApplication(id: string) {
  return applications.find((a) => a.id === id);
}

export function jobFor(app: Application): Job {
  return getJob(app.jobId)!;
}

/** Jobs the user applied to from a job page (mock: stored in this browser). */
export const appliedJobsStore = createLocalStore<{ jobId: string; applied: string }[]>(
  "jobsearch.appliedJobs",
  [],
  (v) => (Array.isArray(v) ? v : []),
);

/** Where an application's page lives: mock ones have detail pages, user ones go to the job. */
export function userApplications(extra: { jobId: string; applied: string }[]): Application[] {
  return extra
    .filter((e) => !applications.some((a) => a.jobId === e.jobId) && getJob(e.jobId))
    .map((e) => ({
      id: `user-${e.jobId}`,
      jobId: e.jobId,
      applied: e.applied,
      stage: "pending" as const,
      needsPrep: false,
      nextStep: "Waiting for the company to review your tailored resume.",
      timeline: [{ date: e.applied, label: "Tailored resume sent" }],
    }))
    .reverse();
}

export function applicationHref(app: Application) {
  return app.id.startsWith("user-") ? `/jobs/${app.jobId}` : `/applications/${app.id}`;
}

/** How an application's status is shown: a pill tone plus text (never colour alone). */
export function stagePills(app: Application): { tone: "brand" | "neutral" | "warning"; label: string }[] {
  const pills: { tone: "brand" | "neutral" | "warning"; label: string }[] = [
    app.stage === "interview" ? { tone: "brand", label: "Interview scheduled" } : { tone: "neutral", label: "Pending" },
  ];
  if (app.needsPrep) pills.push({ tone: "warning", label: "Needs prep" });
  return pills;
}

/** Mock "apply": records the job as applied in this browser. Returns false if already applied. */
export function applyToJob(jobId: string) {
  if (applications.some((a) => a.jobId === jobId) || appliedJobsStore.read().some((a) => a.jobId === jobId)) return false;
  const applied = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  appliedJobsStore.write([...appliedJobsStore.read(), { jobId, applied }]);
  return true;
}
