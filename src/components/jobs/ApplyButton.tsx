"use client";

import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { applications, appliedJobsStore } from "@/data/applications";
import { useAppliedJobs } from "@/data/hooks";

const today = () => new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

/** Mock "apply": marks the job as applied in this browser and confirms it. */
export function ApplyButton({ jobId }: { jobId: string }) {
  const applied = useAppliedJobs();
  const statusRef = useRef<HTMLParagraphElement>(null);
  const existing = applications.find((a) => a.jobId === jobId);
  const mine = applied.find((a) => a.jobId === jobId);

  if (existing) {
    return (
      <p className="text-ink-900">
        You applied on {existing.applied}.{" "}
        <Link href={`/applications/${existing.id}`} className="font-medium text-brand-700 underline underline-offset-4">
          View application
        </Link>
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {!mine && (
        <Button
          onClick={() => {
            appliedJobsStore.write([...appliedJobsStore.read(), { jobId, applied: today() }]);
            requestAnimationFrame(() => statusRef.current?.focus());
          }}
        >
          Apply with tailored resume
        </Button>
      )}
      <p ref={statusRef} tabIndex={-1} role="status" className="focus:outline-none">
        {mine && (
          <span className="block rounded-[var(--radius-control)] border border-success-700 bg-white px-4 py-3 text-ink-900">
            <span aria-hidden="true">✓ </span>
            Applied on {mine.applied} with your tailored resume. We&apos;ll let you know when the company replies.{" "}
            <Link href="/applications?status=pending" className="font-medium text-brand-700 underline underline-offset-4">
              See your applications
            </Link>
          </span>
        )}
      </p>
    </div>
  );
}
