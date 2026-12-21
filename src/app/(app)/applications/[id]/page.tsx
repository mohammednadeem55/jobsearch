import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppPage } from "@/components/app";
import { Badge, ButtonLink, Card } from "@/components/ui";
import { applications, getApplication, jobFor } from "@/data/applications";

// Every id is prerendered by generateStaticParams, so blocking on params is fine.
export const instant = false;

export function generateStaticParams() {
  return applications.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: PageProps<"/applications/[id]">): Promise<Metadata> {
  const app = getApplication((await params).id);
  return { title: app ? `${jobFor(app).title} at ${jobFor(app).company}` : "Application" };
}

export default async function ApplicationPage({ params }: PageProps<"/applications/[id]">) {
  const app = getApplication((await params).id);
  if (!app) notFound();
  const job = jobFor(app);
  const prepPrompt = `Prep me for the ${job.title} interview at ${job.company}`;

  return (
    <AppPage title={`${job.title} at ${job.company}`} description={`${job.location} · ${job.salary} · Applied ${app.applied}`}>
      <p>
        <Link href="/applications" className="text-sm font-medium text-brand-700 underline underline-offset-4">
          ← All applications
        </Link>
      </p>

      <Card className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge tone={app.stage === "interview" ? "brand" : "neutral"}>
            {app.stage === "interview" ? "Interview scheduled" : "Pending"}
          </Badge>
          {app.needsPrep && <Badge>Needs prep</Badge>}
        </div>
        <p>
          <span className="font-semibold">Next step:</span> {app.nextStep}
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/home?prompt=${encodeURIComponent(prepPrompt)}`}>Prepare with the assistant</ButtonLink>
          <ButtonLink href={`/prepare/resume-builder?job=${job.id}`} variant="secondary">
            View tailored resume
          </ButtonLink>
          <ButtonLink href={`/jobs/${job.id}`} variant="secondary">
            View job posting
          </ButtonLink>
        </div>
      </Card>

      <section aria-labelledby="timeline" className="space-y-4">
        <h2 id="timeline" className="text-xl font-semibold">
          Timeline
        </h2>
        <ol className="space-y-0 border-l-2 border-brand-200 pl-6">
          {app.timeline.map((step, i) => (
            <li key={i} className="relative pb-6 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[33px] top-1 size-4 rounded-full border-2 border-white bg-brand-700" />
              <p className="text-sm text-ink-600">{step.date}</p>
              <p className="font-medium">{step.label}</p>
              {step.detail && <p className="text-sm text-ink-700">{step.detail}</p>}
            </li>
          ))}
        </ol>
      </section>
    </AppPage>
  );
}
