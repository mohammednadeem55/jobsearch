"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { EmptyState, Icon, StatusPill, UnderlineTabs } from "@/components/ui";
import { applicationHref, isStatus, jobFor, matchesStatus, stagePills, statuses, type Application } from "@/data/applications";
import { useAllApplications } from "@/data/hooks";

export function stageLabel(app: Application) {
  return app.stage === "interview" ? "Interview scheduled" : "Pending";
}

/** Two-letter company mark, a stand-in for a logo. */
export function CompanyMark({ name }: { name: string }) {
  const letters = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-control)] bg-canvas text-small font-bold text-ink-700 ring-1 ring-border">
      {letters}
    </span>
  );
}

/** Underline tabs plus list rows for the chosen status. */
export function ApplicationList() {
  const raw = useSearchParams().get("status");
  const status = isStatus(raw) ? raw : "applied";
  const all = useAllApplications();
  const shown = all.filter((a) => matchesStatus(a, status));
  const label = statuses.find((s) => s.id === status)!.label;

  return (
    <div className="space-y-6">
      <UnderlineTabs
        label="Filter applications"
        current={status}
        items={statuses.map((s) => ({
          id: s.id,
          label: s.label,
          count: all.filter((a) => matchesStatus(a, s.id)).length,
          href: `/applications?status=${s.id}`,
        }))}
      />

      <h2 className="sr-only">
        {label}: {shown.length} {shown.length === 1 ? "application" : "applications"}
      </h2>

      {shown.length === 0 ? (
        <EmptyState icon="inbox" title="Nothing here yet">
          Applications you send from a job page will show up here.
        </EmptyState>
      ) : (
        <ul className="divide-y divide-border overflow-hidden rounded-[var(--radius-card)] border border-border bg-white">
          {shown.map((app, i) => {
            const job = jobFor(app);
            return (
              <li key={app.id} style={{ animationDelay: `${Math.min(i, 6) * 30}ms` }} className="group relative flex items-start gap-4 px-4 py-4 transition-colors animate-enter hover:bg-canvas sm:items-center sm:px-5">
                <CompanyMark name={job.company} />
                <div className="min-w-0 flex-1 space-y-1 sm:grid sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] sm:items-center sm:gap-6 sm:space-y-0">
                  <div className="min-w-0">
                    <h3 className="text-body font-semibold text-ink-900">
                      {/* The link covers the whole row so the row is one click target. */}
                      <Link href={applicationHref(app)} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-brand-700">
                        {job.title}
                      </Link>
                    </h3>
                    <p className="text-small text-ink-600">
                      {job.company} · {job.location} · Applied {app.applied}
                    </p>
                    <p className="mt-1 line-clamp-1 text-small text-ink-700">{app.nextStep}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:justify-end">
                    {stagePills(app).map((p) => (
                      <StatusPill key={p.label} tone={p.tone}>
                        {p.label}
                      </StatusPill>
                    ))}
                  </div>
                </div>
                <Icon name="chevron" className="mt-3 size-4 shrink-0 text-ink-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-700 sm:mt-0" />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
