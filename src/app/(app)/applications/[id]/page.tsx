import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppPage } from "@/components/app";
import { CompanyMark } from "@/components/applications/ApplicationList";
import { ButtonLink, Card, Icon, StatusPill } from "@/components/ui";
import {
  applications,
  getApplication,
  jobFor,
  stagePills,
} from "@/data/applications";

// Every id is prerendered by generateStaticParams, so blocking on params is fine.
export const instant = false;

export function generateStaticParams() {
  return applications.map((a) => ({ id: a.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/applications/[id]">): Promise<Metadata> {
  const app = getApplication((await params).id);
  return {
    title: app
      ? `${jobFor(app).title} at ${jobFor(app).company}`
      : "Application",
  };
}

export default async function ApplicationPage({
  params,
}: PageProps<"/applications/[id]">) {
  const app = getApplication((await params).id);
  if (!app) notFound();
  const job = jobFor(app);
  const prepPrompt = `Prep me for the ${job.title} interview at ${job.company}`;

  return (
    <AppPage
      back={{ href: "/applications", label: "All applications" }}
      eyebrow="Application"
      title={`${job.title} at ${job.company}`}
      description={`${job.location} · ${job.salary} · Applied ${app.applied}`}
    >
      <Card className="space-y-5">
        <div className="flex items-start gap-4">
          <CompanyMark name={job.company} />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap gap-2">
              {stagePills(app).map((pill) => (
                <StatusPill key={pill.label} tone={pill.tone}>
                  {pill.label}
                </StatusPill>
              ))}
            </div>
            <p className="text-ink-700">
              <span className="font-semibold text-ink-900">Next step:</span>{" "}
              {app.nextStep}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/home?prompt=${encodeURIComponent(prepPrompt)}`}>
            <Icon name="sparkle" className="size-4" />
            Prepare with the assistant
          </ButtonLink>
          <ButtonLink
            href={`/prepare/resume-builder?job=${job.id}`}
            variant="secondary"
          >
            View tailored resume
          </ButtonLink>
          <ButtonLink href={`/jobs/${job.id}`} variant="secondary">
            View job posting
          </ButtonLink>
        </div>
      </Card>

      <section aria-labelledby="timeline" className="space-y-4">
        <h2 id="timeline" className="text-h3">
          Timeline
        </h2>
        <ol>
          {app.timeline.map((step, i) => (
            <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
              {/* Dot and the connector to the next step. */}
              <span
                aria-hidden="true"
                className="relative flex w-3 shrink-0 justify-center"
              >
                <span
                  className={
                    i === app.timeline.length - 1
                      ? "mt-1.5 size-2.5 rounded-full bg-brand-700 ring-4 ring-brand-50"
                      : "mt-1.5 size-2.5 rounded-full bg-border-strong"
                  }
                />
                {i < app.timeline.length - 1 && (
                  <span className="absolute bottom-[-0.375rem] top-5 w-px bg-border" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-small tabular-nums text-ink-600">
                  {step.date}
                </p>
                <p className="font-medium text-ink-900">{step.label}</p>
                {step.detail && (
                  <p className="text-small text-ink-700">{step.detail}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </AppPage>
  );
}
