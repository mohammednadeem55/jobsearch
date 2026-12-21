import Link from "next/link";
import { ProgressBar } from "@/components/ui";
import { profileTasks } from "@/data/dashboard";

export function ProfileCompletion() {
  const done = profileTasks.filter((t) => t.done).length;
  const pct = (done / profileTasks.length) * 100;

  return (
    <div className="space-y-3">
      <ProgressBar value={pct} label="Profile completion" />
      <ul className="space-y-1.5 text-sm">
        {profileTasks.map((t) => (
          <li key={t.id} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={
                t.done
                  ? "grid size-5 place-items-center rounded-full bg-success-700 text-xs text-white"
                  : "size-5 rounded-full border-2 border-border-strong"
              }
            >
              {t.done ? "✓" : ""}
            </span>
            <span className={t.done ? "text-ink-600" : "text-ink-900"}>
              {t.label}
              <span className="sr-only">{t.done ? " (done)" : " (to do)"}</span>
            </span>
          </li>
        ))}
      </ul>
      <Link href="/profile" className="inline-flex min-h-8 items-center text-sm font-medium text-brand-700 underline underline-offset-4">
        Complete your profile
      </Link>
    </div>
  );
}
