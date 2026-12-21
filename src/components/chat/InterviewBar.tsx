"use client";

import { useEffect, useState } from "react";
import { Button, Icon, ProgressBar } from "@/components/ui";
import type { Job } from "@/data/jobs";

const LIMIT = 120;

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * Optional 2-minute answer timer. It never ends the answer or the interview
 * (WCAG 2.2.1): it only shows time, and can be paused or reset.
 */
function AnswerTimer() {
  const [left, setLeft] = useState(LIMIT);
  const [running, setRunning] = useState(false);
  const started = running || left < LIMIT;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  const ended = left === 0;
  // Announce only the moments that matter, not every second.
  const announce = ended ? "Two minutes are up. Finish your thought; there's no penalty." : left === 30 ? "30 seconds left." : "";

  return (
    <div className="flex items-center gap-1.5">
      <span role="status" className="sr-only">
        {announce}
      </span>
      {started && (
        <span
          aria-hidden="true"
          className={`inline-flex min-w-14 justify-center rounded-md px-2 py-1 text-small font-semibold tabular-nums ring-1 ring-inset ${
            ended ? "bg-warning-50 text-warning-700 ring-warning-700/15" : left <= 30 ? "bg-warning-50 text-warning-700 ring-warning-700/15" : "bg-canvas text-ink-900 ring-border"
          }`}
        >
          {ended ? "Time" : fmt(left)}
        </span>
      )}
      {!started ? (
        <Button size="sm" variant="secondary" onClick={() => setRunning(true)}>
          <Icon name="clock" className="size-4" />
          2-min timer
        </Button>
      ) : ended ? (
        <Button size="sm" variant="ghost" onClick={() => { setLeft(LIMIT); setRunning(false); }}>
          <Icon name="refresh" className="size-4" />
          Reset
        </Button>
      ) : (
        <>
          <Button size="icon-sm" variant="ghost" aria-label={running ? `Pause timer, ${fmt(left)} left` : `Resume timer, ${fmt(left)} left`} onClick={() => setRunning((r) => !r)}>
            <Icon name={running ? "pause" : "play"} className="size-4" />
          </Button>
          <Button size="icon-sm" variant="ghost" aria-label="Reset timer" onClick={() => { setLeft(LIMIT); setRunning(false); }}>
            <Icon name="refresh" className="size-4" />
          </Button>
        </>
      )}
    </div>
  );
}

/** Focused header shown while a mock interview runs. */
export function InterviewBar({ job, step, total, onEnd }: { job: Job; step: number; total: number; onEnd: () => void }) {
  return (
    <section aria-label="Mock interview" className="border-b border-border bg-white/95 animate-fade">
      <div className="mx-auto flex max-w-[720px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="caption flex items-center gap-1.5 text-accent-700">
            <Icon name="mic" className="size-4" />
            Mock interview
          </p>
          <p className="truncate text-small font-semibold text-ink-900">
            {job.title} <span className="font-normal text-ink-600">at {job.company}</span>
          </p>
        </div>
        {/* key resets the timer for each new question */}
        <AnswerTimer key={step} />
        <Button size="sm" variant="ghost" onClick={onEnd}>
          End
        </Button>
        <div className="flex w-full items-center gap-3">
          <span className="shrink-0 text-xs font-semibold text-ink-700">
            Question {Math.min(step + 1, total)} of {total}
          </span>
          <ProgressBar value={(step / total) * 100} label="Interview progress" showValue={false} className="flex-1" />
        </div>
      </div>
    </section>
  );
}
