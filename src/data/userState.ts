/**
 * Small bits of state the user changes in the mock app, kept in this browser:
 * saved jobs, prep checklist progress, dashboard choices and preferences.
 * Safe to import on the server.
 */
import { createLocalStore } from "@/lib/localStore";

const record = <T>(v: unknown) => (typeof v === "object" && v && !Array.isArray(v) ? (v as Record<string, T>) : {});
const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

/** Job ids the user saved from the chat. */
export const savedJobsStore = createLocalStore<string[]>("jobsearch.savedJobs", [], strings);

export function toggleSavedJob(jobId: string) {
  const saved = savedJobsStore.read();
  const next = saved.includes(jobId) ? saved.filter((id) => id !== jobId) : [...saved, jobId];
  savedJobsStore.write(next);
  return next.includes(jobId);
}

/** Prep-pack topics the user ticked off, per job id. */
export const prepProgressStore = createLocalStore<Record<string, string[]>>("jobsearch.prepProgress", {}, record);

export function togglePrepTopic(jobId: string, topic: string) {
  const all = prepProgressStore.read();
  const done = all[jobId] ?? [];
  prepProgressStore.write({ ...all, [jobId]: done.includes(topic) ? done.filter((t) => t !== topic) : [...done, topic] });
}

/** Resume variant the user picked in the chat, per job id. */
export const resumeChoiceStore = createLocalStore<Record<string, number>>("jobsearch.resumeChoice", {}, record);

/** "Needs your attention" items marked done, or snoozed until a time (ms). */
export type AttentionState = { status: "done" } | { status: "snoozed"; until: number };
export const attentionStore = createLocalStore<Record<string, AttentionState>>("jobsearch.attention", {}, record);

export function setAttention(id: string, state: AttentionState | null) {
  const { [id]: _old, ...rest } = attentionStore.read();
  void _old;
  attentionStore.write(state ? { ...rest, [id]: state } : rest);
}

/** Whether the home dashboard is open, remembered separately for wide and narrow screens. */
export const dashboardStore = createLocalStore<{ wide?: boolean; narrow?: boolean }>("jobsearch.dashboard", {}, record);

/** Single-key shortcuts ("?" and "/") can be turned off (WCAG 2.1.4). */
export const shortcutsStore = createLocalStore<boolean>("jobsearch.singleKeyShortcuts", true, (v) => v !== false);
