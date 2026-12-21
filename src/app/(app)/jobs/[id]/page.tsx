import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppPage } from "@/components/app";
import { CompanyMark } from "@/components/applications/ApplicationList";
import { ApplyButton } from "@/components/jobs/ApplyButton";
import { Badge, ButtonLink, Card, Icon, type IconName } from "@/components/ui";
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

function Fact({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    // A <dl> group may only hold <dt>/<dd>, so the icon sits inside the <dt>.
    <div className="relative min-h-9 pl-12">
      <dt className="text-xs text-ink-600">
        <span aria-hidden="true" className="absolute left-0 top-0 grid size-9 place-items-center rounded-[var(--radius-control)] bg-canvas text-ink-600 ring-1 ring-border">
          <Icon name={icon} className="size-4" />
        </span>
        {label}
      </dt>
      <dd className="text-small font-semibold text-ink-900">{value}</dd>
    </div>
  );
}

export default async function JobPage({ params }: PageProps<"/jobs/[id]">) {
  const job = getJob((await params).id);
  if (!job) notFound();
  const prompt = `Prep me for the ${job.title} interview at ${job.company}`;

  return (
    <AppPage
      back={{ href: "/jobs", label: "All jobs" }}
      eyebrow={job.domain}
      icon="briefcase"
      title={job.title}
      description={`${job.company} · ${job.location} · Posted ${job.posted}`}
      actions={
        <ButtonLink href={`/home?prompt=${encodeURIComponent(prompt)}`} variant="secondary">
          <Icon name="target" className="size-4" />
          Prepare with the assistant
        </ButtonLink>
      }
    >
      <Card className="p-5">
        <dl className="grid gap-5 sm:grid-cols-4">
          <Fact icon="chart" label="Salary" value={job.salary} />
          <Fact icon="home" label="Location" value={job.location} />
          <Fact icon="clock" label="Experience" value={job.experience} />
          <Fact icon="calendar" label="Posted" value={job.posted} />
        </dl>
      </Card>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-8">
          <section aria-labelledby="about" className="space-y-2">
            <h2 id="about" className="text-h3">
              About {job.company}
            </h2>
            <p>{job.about}</p>
          </section>

          <section aria-labelledby="responsibilities" className="space-y-3">
            <h2 id="responsibilities" className="text-h3">
              What you&apos;ll do
            </h2>
            <ul className="space-y-2">
              {job.responsibilities.map((r) => (
                <li key={r} className="flex gap-3">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-brand-700" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="skills" className="space-y-3">
            <h2 id="skills" className="text-h3">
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
        </div>

        <aside aria-labelledby="apply-heading" className="lg:sticky lg:top-6 lg:self-start">
          <Card className="space-y-4 p-5">
            <div className="flex items-center gap-3">
              <CompanyMark name={job.company} />
              <div>
                <h2 id="apply-heading" className="text-body font-semibold text-ink-900">
                  {job.company}
                </h2>
                <p className="text-small text-ink-600">{job.location}</p>
              </div>
            </div>
            <ApplyButton jobId={job.id} />
          </Card>
        </aside>
      </div>
    </AppPage>
  );
}
