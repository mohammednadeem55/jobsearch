"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Button, Icon, Skeleton, toast } from "@/components/ui";
import { applications, appliedJobsStore } from "@/data/applications";
import { useAppliedJobs } from "@/data/hooks";

const today = () =>
  new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** Mock "apply": marks the job as applied in this browser and confirms it. */
export function ApplyButton({ jobId }: { jobId: string }) {
  const applied = useAppliedJobs();
  const statusRef = useRef<HTMLDivElement>(null);
  const [sending, setSending] = useState(false);
  const existing = applications.find((a) => a.jobId === jobId);
  const mine = applied.find((a) => a.jobId === jobId);

  if (existing) {
    return (
      <p className="text-ink-900">
        You applied on {existing.applied}.{" "}
        <Link
          href={`/applications/${existing.id}`}
          className="font-medium text-brand-700 underline underline-offset-4"
        >
          View application
        </Link>
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {!mine && !sending && (
        <Button
          onClick={() => {
            // Simulate tailoring and sending the resume for a moment.
            // Focus moves to the result area so it isn't lost when the button goes.
            setSending(true);
            requestAnimationFrame(() => statusRef.current?.focus());
            setTimeout(() => {
              appliedJobsStore.write([
                ...appliedJobsStore.read(),
                { jobId, applied: today() },
              ]);
              setSending(false);
              toast("Application sent with your tailored resume.");
              requestAnimationFrame(() => statusRef.current?.focus());
            }, 900);
          }}
        >
          <Icon name="send" className="size-4" />
          Apply with tailored resume
        </Button>
      )}
      {sending && (
        <div className="space-y-2 rounded-[var(--radius-card)] border border-border bg-canvas p-4">
          <p className="text-sm font-medium text-ink-700">
            Tailoring your resume…
          </p>
          <Skeleton className="w-3/4" />
          <Skeleton className="w-1/2" />
          <Skeleton className="w-2/3" />
        </div>
      )}
      {/* The toast announces the result; this block is the lasting visual confirmation. */}
      <div ref={statusRef} tabIndex={-1} className="focus:outline-none">
        {mine && (
          <p className="flex items-start gap-3 rounded-[var(--radius-card)] border border-success-700/40 bg-white px-4 py-3 text-ink-900 animate-enter">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-success-700 text-white">
              <Icon name="check" className="size-4" />
            </span>
            <span>
              Applied on {mine.applied} with your tailored resume. We&apos;ll
              let you know when the company replies.{" "}
              <Link
                href="/applications?status=pending"
                className="font-medium text-brand-700 underline underline-offset-4"
              >
                See your applications
              </Link>
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
