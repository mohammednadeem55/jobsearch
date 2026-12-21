import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppPage } from "@/components/app";
import { ApplyButton } from "@/components/jobs/ApplyButton";
import { Badge, ButtonLink, Card } from "@/components/ui";
import { getJob, jobs } from "@/data/jobs";

// Every id is prerendered by generateStaticParams, so blocking on params is fine.
export const instant = false;

export function generateStaticParams() {
  return jobs.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: PageProps<"/jobs/[id]">): Promise<Metadata> {
  const job = getJob((await params).id);
  return { title: job ? `${job.title} at ${job.company}` : "Job" };
}

export default async function JobPage({ params }: PageProps<"/jobs/[id]">) {
  const job = getJob((await params).id);
  if (!job) notFound();
  const prompt = `Prep me for the ${job.title} interview at ${job.company}`;

  return (
    <AppPage title={job.title} description={`${job.company} · ${job.location} · Posted ${job.posted}`}>
      <p>
        <Link href="/jobs" className="text-sm font-medium text-brand-700 underline underline-offset-4">
          ← All jobs
        </Link>
      </p>

      <Card className="space-y-5">
        <div className="flex flex-wrap gap-2">
          <Badge tone="neutral">{job.domain}</Badge>
          <Badge tone="neutral">{job.experience}</Badge>
        </div>
        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-ink-600">Salary</dt>
            <dd className="font-semibold">{job.salary}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-600">Location</dt>
            <dd className="font-semibold">{job.location}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-600">Experience</dt>
            <dd className="font-semibold">{job.experience}</dd>
          </div>
        </dl>
        <div className="flex flex-wrap items-start gap-3">
          <ButtonLink href={`/home?prompt=${encodeURIComponent(prompt)}`} variant="secondary">
            Prepare with the assistant
          </ButtonLink>
        </div>
        <ApplyButton jobId={job.id} />
      </Card>

      <section aria-labelledby="about" className="space-y-2">
        <h2 id="about" className="text-xl font-semibold">
          About {job.company}
        </h2>
        <p className="text-ink-700">{job.about}</p>
      </section>

      <section aria-labelledby="responsibilities" className="space-y-2">
        <h2 id="responsibilities" className="text-xl font-semibold">
          What you&apos;ll do
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-ink-700">
          {job.responsibilities.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills" className="space-y-2">
        <h2 id="skills" className="text-xl font-semibold">
          Skills they want
        </h2>
        <ul className="flex flex-wrap gap-2">
          {job.skills.map((s) => (
            <li key={s}>
              <Badge>{s}</Badge>
            </li>
          ))}
        </ul>
      </section>
    </AppPage>
  );
}
