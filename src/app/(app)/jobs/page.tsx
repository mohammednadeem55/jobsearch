import type { Metadata } from "next";
import { AppPage } from "@/components/app";
import { Badge, ButtonLink, Card, VisuallyHidden } from "@/components/ui";
import { jobs } from "@/data/jobs";

export const metadata: Metadata = { title: "Jobs" };

export default function JobsPage() {
  return (
    <AppPage title="Jobs" description="Sample IT roles for now. Pick one to start preparing.">
      <ul className="grid gap-4 sm:grid-cols-2">
        {jobs.map((job) => (
          <li key={job.id}>
            <Card className="flex h-full flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold">{job.title}</h2>
                <Badge tone="neutral">{job.domain}</Badge>
              </div>
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-ink-600">Company</dt>
                <dd>{job.company}</dd>
                <dt className="text-ink-600">Location</dt>
                <dd>{job.location}</dd>
                <dt className="text-ink-600">Experience</dt>
                <dd>{job.experience}</dd>
              </dl>
              <ButtonLink href="/home" variant="secondary" className="mt-auto self-start">
                Prepare for this job
                <VisuallyHidden>{`: ${job.title} at ${job.company}`}</VisuallyHidden>
              </ButtonLink>
            </Card>
          </li>
        ))}
      </ul>
    </AppPage>
  );
}
