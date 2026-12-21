"use client";

import Link from "next/link";
import { Icon, ProgressRing } from "@/components/ui";
import { useProfileTasks } from "@/data/hooks";

/** Profile checklist; each item links to its section on /profile. */
export function ProfileCompletion({ showLink = true }: { showLink?: boolean }) {
  const tasks = useProfileTasks();
  const done = tasks.filter((t) => t.done).length;
  const pct = (done / tasks.length) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <ProgressRing value={pct} label="Profile completion" />
        <p className="text-small text-ink-700">
          <span className="font-semibold text-ink-900">
            {done} of {tasks.length} done.
          </span>{" "}
          {done === tasks.length ? "Your profile is complete." : "A fuller profile means better matches and resumes."}
        </p>
      </div>
      <ul className="space-y-0.5 text-small">
        {tasks.map((t) => (
          <li key={t.id}>
            <Link
              href={t.href}
              className="flex min-h-9 items-center gap-2 rounded-[var(--radius-control)] px-1.5 transition-colors hover:bg-brand-50"
            >
              <span
                aria-hidden="true"
                className={
                  t.done
                    ? "grid size-5 shrink-0 place-items-center rounded-full bg-success-700 text-white"
                    : "size-5 shrink-0 rounded-full border-2 border-border-strong"
                }
              >
                {t.done && <Icon name="check" className="size-3.5" strokeWidth={2.5} />}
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
        <Link href="/profile" className="inline-flex min-h-8 items-center text-small font-medium text-brand-700 underline underline-offset-4">
          Complete your profile
        </Link>
      )}
    </div>
  );
}
