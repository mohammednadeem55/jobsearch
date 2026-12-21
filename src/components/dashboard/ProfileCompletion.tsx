"use client";

import Link from "next/link";
import { ProgressBar } from "@/components/ui";
import { useProfileTasks } from "@/data/hooks";

/** Profile checklist; each item links to its section on /profile. */
export function ProfileCompletion({ showLink = true }: { showLink?: boolean }) {
  const tasks = useProfileTasks();
  const done = tasks.filter((t) => t.done).length;
  const pct = (done / tasks.length) * 100;

  return (
    <div className="space-y-3">
      <ProgressBar value={pct} label="Profile completion" />
      <ul className="space-y-0.5 text-sm">
        {tasks.map((t) => (
          <li key={t.id}>
            <Link
              href={t.href}
              className="flex min-h-8 items-center gap-2 rounded-[var(--radius-control)] px-1 hover:bg-brand-50"
            >
              <span
                aria-hidden="true"
                className={
                  t.done
                    ? "grid size-5 shrink-0 place-items-center rounded-full bg-success-700 text-xs text-white"
                    : "size-5 shrink-0 rounded-full border-2 border-border-strong"
                }
              >
                {t.done ? "✓" : ""}
              </span>
              <span className={t.done ? "text-ink-600" : "text-ink-900 underline underline-offset-4"}>
                {t.label}
                <span className="sr-only">{t.done ? " (done)" : " (to do)"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {showLink && (
        <Link href="/profile" className="inline-flex min-h-8 items-center text-sm font-medium text-brand-700 underline underline-offset-4">
          Complete your profile
        </Link>
      )}
    </div>
  );
}
