"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon, type IconName } from "@/components/ui";
import { applicationHref, jobFor, matchesStatus, statuses, type StatusId } from "@/data/applications";
import { useAllApplications } from "@/data/hooks";
import { cn } from "@/lib/cn";
import { useCountUp } from "@/lib/useCountUp";

const icons: Record<StatusId, IconName> = { applied: "send", pending: "clock", prep: "target", interview: "calendar" };

function Count({ value }: { value: number }) {
  const shown = useCountUp(value);
  return (
    <>
      {/* The animated number is decorative; screen readers get the real value. */}
      <span aria-hidden="true" className="text-h2 tabular-nums text-ink-900">
        {shown}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}

/**
 * Application counts. Each card expands in place to show the three latest
 * applications with that status.
 */
export function StatGrid() {
  const apps = useAllApplications();
  const [open, setOpen] = useState<StatusId | null>(null);

  return (
    <ul className="grid grid-cols-2 gap-2">
      {statuses.map((s) => {
        const matching = apps.filter((a) => matchesStatus(a, s.id));
        const expanded = open === s.id;
        const panelId = `stat-${s.id}`;
        return (
          <li key={s.id} className={cn("rounded-[var(--radius-card)] border bg-white transition-[border-color,box-shadow] duration-200", expanded ? "col-span-2 border-border-mid shadow-[var(--shadow-sm)]" : "border-border hover:border-border-mid")}>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? null : s.id)}
              className="flex min-h-[5.5rem] w-full flex-col gap-1 rounded-[var(--radius-card)] p-3 text-left"
            >
              <span className="flex w-full items-center justify-between">
                <Count value={matching.length} />
                <span className="grid size-7 place-items-center rounded-full bg-subtle text-ink-500">
                  <Icon name={icons[s.id]} className="size-4" />
                </span>
              </span>
              <span className="flex w-full items-center justify-between gap-1">
                <span className="text-small font-semibold text-ink-900">{s.label}</span>
                <Icon name="chevron" className={cn("size-4 text-ink-400 transition-transform duration-200", expanded ? "-rotate-90" : "rotate-90")} />
              </span>
            </button>
            {expanded && (
              <div id={panelId} className="border-t border-border px-3 pb-3 pt-2 animate-fade">
                {matching.length === 0 ? (
                  <p className="py-2 text-small text-ink-600">None yet.</p>
                ) : (
                  <ul className="space-y-0.5">
                    {matching.slice(0, 3).map((a) => {
                      const job = jobFor(a);
                      return (
                        <li key={a.id}>
                          <Link href={applicationHref(a)} className="flex min-h-10 items-center justify-between gap-2 rounded-md px-2 text-small hover:bg-subtle">
                            <span className="min-w-0 truncate" title={`${job.title} at ${job.company}`}>
                              <span className="font-medium text-ink-900">{job.title}</span>
                              <span className="text-ink-600"> · {job.company}</span>
                            </span>
                            <span className="shrink-0 text-xs tabular-nums text-ink-600">{a.applied.replace(/ \d{4}$/, "")}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <Link href={`/applications?status=${s.id}`} className="mt-1 inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-small font-semibold text-brand-700 hover:bg-subtle">
                  View all {s.label.toLowerCase()}
                  <Icon name="chevron" className="size-4" />
                </Link>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
