import type { Metadata } from "next";
import Link from "next/link";
import { AppPage } from "@/components/app";
import { CompanyMark } from "@/components/applications/ApplicationList";
import { Icon } from "@/components/ui";
import { domains, jobs } from "@/data/jobs";

export const metadata: Metadata = { title: "Jobs" };

export default function JobsPage() {
  return (
    <AppPage eyebrow="Workspace" icon="briefcase" title="Jobs" description="Sample IT roles across six domains. Open one to see details, prepare or apply.">
      {domains.map((domain) => {
        const inDomain = jobs.filter((j) => j.domain === domain);
        if (!inDomain.length) return null;
        const id = `domain-${domain.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        return (
          <section key={domain} aria-labelledby={id} className="space-y-3">
            <h2 id={id} className="caption">
              {domain}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {inDomain.map((job, i) => (
                <li key={job.id} className="animate-enter" style={{ animationDelay: `${Math.min(i, 6) * 40}ms` }}>
                  <div className="group relative flex h-full gap-4 rounded-[var(--radius-card)] border border-border bg-white p-5 transition-[border-color,box-shadow] duration-200 hover:border-border-mid hover:shadow-[var(--shadow-md)] has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-700">
                    <CompanyMark name={job.company} />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div>
                        <h3 className="text-body font-semibold text-ink-900">
                          {/* The link covers the whole card so the card is one click target. */}
                          <Link href={`/jobs/${job.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                            {job.title}
                          </Link>
                        </h3>
                        <p className="text-small text-ink-600">
                          {job.company} · {job.location}
                        </p>
                      </div>
                      <p className="flex flex-wrap gap-x-4 gap-y-1 text-small text-ink-700">
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="chart" className="size-4 text-ink-400" />
                          {job.salary}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="clock" className="size-4 text-ink-400" />
                          {job.experience}
                        </span>
                      </p>
                      <p className="text-xs text-ink-600">Posted {job.posted}</p>
                    </div>
                    <Icon name="chevron" className="size-4 shrink-0 self-center text-ink-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-700" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </AppPage>
  );
}
