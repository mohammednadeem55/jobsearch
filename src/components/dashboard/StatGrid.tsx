"use client";

import Link from "next/link";
import { Icon, type IconName } from "@/components/ui";
import { matchesStatus, statuses, type StatusId } from "@/data/applications";
import { useAllApplications } from "@/data/hooks";
import { useCountUp } from "@/lib/useCountUp";

const icons: Record<StatusId, IconName> = { applied: "send", pending: "clock", prep: "alert", interview: "calendar" };

function Stat({ id, label, hint, value }: { id: StatusId; label: string; hint: string; value: number }) {
  const shown = useCountUp(value);
  return (
    <Link
      href={`/applications?status=${id}`}
      className="group flex h-full flex-col gap-1 rounded-[var(--radius-card)] border border-border bg-white p-3 shadow-[var(--shadow-xs)] transition-[border-color,box-shadow,transform] duration-200 ease-[var(--ease-out)] hover:border-brand-200 hover:shadow-[var(--shadow-md)] motion-safe:hover:-translate-y-0.5"
    >
      <span className="flex items-center justify-between">
        {/* The animated number is decorative; screen readers get the real value. */}
        <span aria-hidden="true" className="text-2xl font-semibold tabular-nums text-brand-700">
          {shown}
        </span>
        <span className="sr-only">{value}</span>
        <span className="grid size-8 place-items-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-100">
          <Icon name={icons[id]} className="size-4" />
        </span>
      </span>
      <span className="text-sm font-semibold text-navy-900">{label}</span>
      <span className="text-xs text-ink-600">{hint}</span>
    </Link>
  );
}

/** Application counts; each card opens /applications filtered by that status. */
export function StatGrid() {
  const apps = useAllApplications();
  return (
    <ul className="grid grid-cols-2 gap-3">
      {statuses.map((s) => (
        <li key={s.id}>
          <Stat id={s.id} label={s.label} hint={s.hint} value={apps.filter((a) => matchesStatus(a, s.id)).length} />
        </li>
      ))}
    </ul>
  );
}
