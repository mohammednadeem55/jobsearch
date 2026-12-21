/**
 * Mock "Regenerate" for tailored resume bullets: three versions of the same
 * achievements, each with a different emphasis. Safe to import on the server.
 */
import { jobs } from "./jobs";
import { roleKits } from "./roleKits";

export type ResumeVariant = { label: string; bullets: string[] };

/** Cut a bullet to its first clause, keeping the number that makes it believable. */
function concise(bullet: string) {
  const cut = bullet.split(/,| by | using | through /)[0].replace(/\.$/, "");
  return /\d/.test(cut) ? `${cut}.` : bullet;
}

export function resumeVariants(jobId: string): ResumeVariant[] {
  const kit = roleKits[jobId];
  const job = jobs.find((j) => j.id === jobId);
  if (!kit || !job) return [];
  const skills = job.skills.slice(0, 3);
  return [
    { label: "Results first", bullets: kit.bullets },
    { label: "Keyword-matched", bullets: kit.bullets.map((b, i) => `${b.replace(/\.$/, "")} (${skills[i % skills.length]}).`) },
    { label: "Concise", bullets: kit.bullets.map(concise) },
  ];
}
