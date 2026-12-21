"use client";

import Link from "next/link";
import { matchesStatus, statuses } from "@/data/applications";
import { useAllApplications } from "@/data/hooks";

/** Application counts; each card opens /applications filtered by that status. */
export function StatGrid() {
  const apps = useAllApplications();
  return (
    <ul className="grid grid-cols-2 gap-3">
      {statuses.map((s) => (
        <li key={s.id}>
          <Link
            href={`/applications?status=${s.id}`}
            className="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-white p-3 hover:border-brand-700 hover:bg-brand-50"
          >
            <span className="text-2xl font-semibold text-brand-700">{apps.filter((a) => matchesStatus(a, s.id)).length}</span>
            <span className="text-sm font-medium text-ink-900">{s.label}</span>
            <span className="text-xs text-ink-600">{s.hint}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
