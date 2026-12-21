"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Badge, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  applicationHref,
  isStatus,
  jobFor,
  matchesStatus,
  statuses,
  type Application,
} from "@/data/applications";
import { useAllApplications } from "@/data/hooks";

export function stageLabel(app: Application) {
  return app.stage === "interview" ? "Interview scheduled" : "Pending";
}

/** Filter tabs plus the list of applications for the chosen status. */
export function ApplicationList() {
  const raw = useSearchParams().get("status");
  const status = isStatus(raw) ? raw : "applied";
  const all = useAllApplications();
  const shown = all.filter((a) => matchesStatus(a, status));
  const label = statuses.find((s) => s.id === status)!.label;

  return (
    <div className="space-y-6">
      <nav aria-label="Filter applications">
        <ul className="flex flex-wrap gap-2">
          {statuses.map((s) => {
            const current = s.id === status;
            return (
              <li key={s.id}>
                <Link
                  href={`/applications?status=${s.id}`}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium",
                    current
                      ? "border-brand-700 bg-brand-700 text-white"
                      : "border-border-strong bg-white text-ink-900 hover:bg-brand-50",
                  )}
                >
                  {s.label}
                  <span className={cn("rounded-full px-2 text-xs", current ? "bg-white/20" : "bg-surface-muted")}>
                    {all.filter((a) => matchesStatus(a, s.id)).length}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <h2 className="text-lg font-semibold">
        {label}: {shown.length} {shown.length === 1 ? "application" : "applications"}
      </h2>

      {shown.length === 0 ? (
        <p className="text-ink-600">Nothing here yet.</p>
      ) : (
        <ul className="space-y-3">
          {shown.map((app) => {
            const job = jobFor(app);
            return (
              <li key={app.id}>
                <Card interactive className="relative space-y-2 p-4 focus-within:ring-2 focus-within:ring-brand-700">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-semibold">
                      <Link href={applicationHref(app)} className="text-brand-700 underline underline-offset-4 after:absolute after:inset-0 focus:outline-none">
                        {job.title} at {job.company}
                      </Link>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <Badge tone={app.stage === "interview" ? "brand" : "neutral"}>{stageLabel(app)}</Badge>
                      {app.needsPrep && <Badge>Needs prep</Badge>}
                    </div>
                  </div>
                  <p className="text-sm text-ink-600">
                    Applied {app.applied} · {job.location}
                  </p>
                  <p className="text-sm text-ink-900">
                    <span className="font-medium">Next step:</span> {app.nextStep}
                  </p>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
