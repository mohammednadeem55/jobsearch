"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink, Card, Skeleton } from "@/components/ui";
import { cn } from "@/lib/cn";
import { applications } from "@/data/applications";
import { getJob } from "@/data/jobs";
import { baseResume } from "@/data/prepare";
import { roleKits } from "@/data/roleKits";
import { useSession } from "@/lib/session";

const versions = [
  { id: "base", label: "Base resume" },
  ...applications
    .map((a) => getJob(a.jobId)!)
    .filter((j) => roleKits[j.id])
    .map((j) => ({ id: j.id, label: `${j.title} · ${j.company}` })),
];

/** Base resume plus a tailored version per applied job, with a live preview. */
export function ResumeBuilder() {
  const requested = useSearchParams().get("job");
  const active = versions.some((v) => v.id === requested) ? requested! : "base";
  const user = useSession();
  // Briefly show a shimmer when switching versions, as if the resume were being tailored.
  const [ready, setReady] = useState(active);
  const loading = ready !== active;
  useEffect(() => {
    if (ready === active) return;
    const t = setTimeout(() => setReady(active), 350);
    return () => clearTimeout(t);
  }, [active, ready]);
  const job = active === "base" ? undefined : getJob(active);
  const kit = job ? roleKits[job.id] : undefined;

  const headline = job ? `${job.title} candidate` : baseResume.headline;
  const summary = kit?.summary ?? baseResume.summary;
  const skills = job ? job.skills : baseResume.skills;
  const experience = baseResume.experience.map((e, i) =>
    i === 0 && kit ? { ...e, bullets: kit.bullets } : e,
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[16rem_1fr]">
      <nav aria-label="Resume versions">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-ink-600">
          Versions
        </h2>
        <ul className="space-y-1">
          {versions.map((v) => {
            const current = v.id === active;
            return (
              <li key={v.id}>
                <Link
                  href={
                    v.id === "base"
                      ? "/prepare/resume-builder"
                      : `/prepare/resume-builder?job=${v.id}`
                  }
                  scroll={false}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center rounded-[var(--radius-control)] px-3 text-sm font-medium transition-colors duration-200",
                    current
                      ? "bg-brand-700 text-white shadow-[var(--shadow-sm)]"
                      : "text-ink-900 hover:bg-brand-50",
                  )}
                >
                  {v.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <section aria-labelledby="preview-title" className="space-y-4">
        <h2 id="preview-title" className="sr-only">
          Preview
        </h2>
        {loading ? (
          <Card className="space-y-4" aria-busy="true">
            <Skeleton className="h-7 w-1/3" />
            <Skeleton className="w-1/2" />
            <Skeleton className="mt-6 w-full" />
            <Skeleton className="w-5/6" />
            <Skeleton className="mt-6 w-2/3" />
            <Skeleton className="w-3/4" />
            <Skeleton className="w-1/2" />
          </Card>
        ) : (
          <Card className="space-y-5 animate-enter">
            <header className="border-b border-border pb-4">
              <p className="text-2xl font-semibold">{user.name}</p>
              <p className="text-ink-700">{headline}</p>
              <p className="text-sm text-ink-600">
                {user.email} · +91 98765 43210 · Bengaluru
              </p>
            </header>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-800">
                Summary
              </h3>
              <p className="mt-1 text-ink-900">{summary}</p>
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-800">
                Experience
              </h3>
              {experience.map((e) => (
                <div key={e.company}>
                  <p className="font-semibold">
                    {e.role}, {e.company}{" "}
                    <span className="font-normal text-ink-600">
                      ({e.period})
                    </span>
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-ink-900">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-800">
                Skills
              </h3>
              <p className="mt-1 text-ink-900">{skills.join(" · ")}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-800">
                Education
              </h3>
              <p className="mt-1 text-ink-900">{baseResume.education}</p>
            </div>
          </Card>
        )}
        <div className="flex flex-wrap gap-3">
          <ButtonLink
            href={`/home?prompt=${encodeURIComponent(job ? `Tailor my resume for the ${job.title} job at ${job.company}` : "Tailor my resume")}`}
          >
            Edit with the assistant
          </ButtonLink>
          {job && (
            <ButtonLink href={`/jobs/${job.id}`} variant="secondary">
              View job posting
            </ButtonLink>
          )}
        </div>
      </section>
    </div>
  );
}
