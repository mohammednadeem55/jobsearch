"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Icon, ProgressRing, toast } from "@/components/ui";
import { profileStore } from "@/data/profile";
import { useProfileTasks } from "@/data/hooks";

/** Profile checklist; each item links to its section on /profile. */
export function ProfileCompletion({ showLink = true }: { showLink?: boolean }) {
  const tasks = useProfileTasks();
  const done = tasks.filter((t) => t.done).length;
  const pct = (done / tasks.length) * 100;
  const [adding, setAdding] = useState(false);
  const [skill, setSkill] = useState("");

  function addSkill(e: FormEvent) {
    e.preventDefault();
    const value = skill.trim();
    if (!value) return;
    const p = profileStore.read();
    profileStore.write({ ...p, skills: p.skills.trim() ? `${p.skills}, ${value}` : value });
    toast(`Added “${value}” to your skills.`);
    setSkill("");
    setAdding(false);
  }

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
              className="flex min-h-9 items-center gap-2 rounded-[var(--radius-control)] px-1.5 transition-colors hover:bg-subtle"
            >
              <span
                aria-hidden="true"
                className={
                  t.done
                    ? "grid size-5 shrink-0 place-items-center rounded-full bg-success-50 text-success-700 ring-1 ring-success-700/20"
                    : "size-5 shrink-0 rounded-full border-2 border-border-strong"
                }
              >
                {t.done && <Icon name="check" className="size-3.5" strokeWidth={2.5} />}
              </span>
              <span className={t.done ? "text-ink-600" : "text-ink-900"}>
                {t.label}
                <span className="sr-only">{t.done ? " (done)" : " (to do)"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {adding ? (
        <form onSubmit={addSkill} className="flex gap-2 animate-fade">
          <label htmlFor="quick-skill" className="sr-only">
            Skill to add
          </label>
          <input
            id="quick-skill"
            autoFocus
            value={skill}
            onChange={(e) => setSkill(e.currentTarget.value)}
            onKeyDown={(e) => e.key === "Escape" && setAdding(false)}
            placeholder="e.g. React, SQL"
            className="min-h-9 min-w-0 flex-1 rounded-[var(--radius-control)] border border-border-strong px-2.5 text-small text-ink-900 placeholder:text-ink-600"
          />
          <Button size="sm" type="submit" disabled={!skill.trim()}>
            Add
          </Button>
        </form>
      ) : (
        <Button size="sm" variant="secondary" className="w-full" onClick={() => setAdding(true)}>
          <Icon name="plus" className="size-4" />
          Add a skill
        </Button>
      )}
      {showLink && (
        <Link href="/profile" className="inline-flex min-h-9 items-center gap-1 rounded-md text-small font-semibold text-brand-700 hover:underline">
          Complete your profile
        </Link>
      )}
    </div>
  );
}
