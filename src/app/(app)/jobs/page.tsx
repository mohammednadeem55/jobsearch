import type { Metadata } from "next";
import Link from "next/link";
import { AppPage } from "@/components/app";
import { Badge, Card } from "@/components/ui";
import { domains, jobs } from "@/data/jobs";

export const metadata: Metadata = { title: "Jobs" };

export default function JobsPage() {
  return (
    <AppPage title="Jobs" description="Sample IT roles across six domains. Open one to see details, prepare or apply.">
      {domains.map((domain) => {
        const inDomain = jobs.filter((j) => j.domain === domain);
        if (!inDomain.length) return null;
        const id = `domain-${domain.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        return (
          <section key={domain} aria-labelledby={id} className="space-y-3">
            <h2 id={id} className="text-lg font-semibold">
              {domain}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {inDomain.map((job) => (
                <li key={job.id}>
                  <Card className="relative flex h-full flex-col gap-3 focus-within:ring-2 focus-within:ring-brand-700 hover:border-brand-700">
                    <h3 className="text-lg font-semibold">
                      {/* The link covers the whole card so the card is one click target. */}
                      <Link href={`/jobs/${job.id}`} className="text-brand-700 underline underline-offset-4 after:absolute after:inset-0 focus:outline-none">
                        {job.title}
                      </Link>
                    </h3>
                    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                      <dt className="text-ink-600">Company</dt>
                      <dd>{job.company}</dd>
                      <dt className="text-ink-600">Location</dt>
                      <dd>{job.location}</dd>
                      <dt className="text-ink-600">Experience</dt>
                      <dd>{job.experience}</dd>
                      <dt className="text-ink-600">Salary</dt>
                      <dd>{job.salary}</dd>
                    </dl>
                    <div className="mt-auto">
                      <Badge tone="neutral">Posted {job.posted}</Badge>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </AppPage>
  );
}
