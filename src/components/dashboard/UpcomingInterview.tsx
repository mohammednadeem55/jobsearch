"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Icon, StatusPill } from "@/components/ui";
import { upcomingInterview } from "@/data/dashboard";
import { getJob } from "@/data/jobs";
import { askChat } from "@/lib/events";
import { useNow } from "@/lib/useNow";

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/** "in 2 days", "in 5 hours", "in 20 minutes", or null once it has started. */
function countdown(at: number, now: number) {
  const diff = at - now;
  if (diff <= 0) return null;
  const minutes = Math.round(diff / 60_000);
  if (minutes < 60) return rtf.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (hours < 36) return rtf.format(hours, "hour");
  return rtf.format(Math.round(hours / 24), "day");
}

export function UpcomingInterview() {
  const router = useRouter();
  const now = useNow();
  const job = getJob(upcomingInterview.jobId)!;
  const left = now ? countdown(Date.parse(upcomingInterview.at), now) : undefined;

  return (
    <div className="space-y-3 rounded-[var(--radius-card)] border border-border bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-small font-semibold text-ink-900">{job.title}</p>
          <p className="text-xs text-ink-600">{job.company}</p>
        </div>
        {/* Reserve the pill's space so nothing shifts when the time appears. */}
        <span className="min-h-6 shrink-0">
          {left !== undefined && <StatusPill tone={left ? "brand" : "neutral"}>{left ?? "Started"}</StatusPill>}
        </span>
      </div>
      <p className="flex items-center gap-2 text-small text-ink-700">
        <Icon name="calendar" className="size-4 text-ink-500" />
        <span className="tabular-nums">{upcomingInterview.label}</span>
      </p>
      <p className="flex items-center gap-2 text-xs text-ink-600">
        <Icon name="mic" className="size-4 text-ink-500" />
        {upcomingInterview.round}
      </p>
      <div className="flex gap-2">
        <Button size="sm" className="flex-1" onClick={() => askChat(`Start a mock interview for the ${job.title} role at ${job.company}`, router.push)}>
          Practise now
        </Button>
        <Link href={`/applications/${upcomingInterview.appId}`} className="inline-flex min-h-9 items-center rounded-[var(--radius-control)] border border-border-mid px-3 text-small font-semibold text-ink-900 hover:bg-canvas">
          Details
        </Link>
      </div>
    </div>
  );
}
