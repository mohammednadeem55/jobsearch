import Link from "next/link";
import { Suspense } from "react";
import { Badge, ButtonLink, Card, Icon } from "@/components/ui";
import { applications } from "@/data/applications";
import { getJob } from "@/data/jobs";
import {
  commonMistakes,
  communicationGuides,
  companyNotes,
  domainTopics,
  mockSessions,
  skillGaps,
} from "@/data/prepare";
import { roleKits } from "@/data/roleKits";
import { ResumeBuilder } from "./ResumeBuilder";

const askHref = (prompt: string) => `/home?prompt=${encodeURIComponent(prompt)}`;
const linkClass = "font-medium text-brand-700 underline underline-offset-4";

function MockInterviews() {
  return (
    <>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={askHref("Start a mock interview for the Frontend Engineer job at Acme Fintech")}>
          Start new mock interview
        </ButtonLink>
        <ButtonLink href={askHref("Run a 15-minute mock HR round")} variant="secondary">
          Practise an HR round
        </ButtonLink>
      </div>
      <section aria-labelledby="past" className="space-y-3">
        <h2 id="past" className="text-h3">
          Past sessions
        </h2>
        <ul className="space-y-3">
          {mockSessions.map((s) => (
            <li key={s.id}>
              <Card className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{s.round}</Badge>
                    <span className="text-small text-ink-600">{s.date}</span>
                  </div>
                  <h3 className="font-semibold">{s.role}</h3>
                  <p className="text-small text-ink-700">{s.note}</p>
                </div>
                <div className="text-right">
                  <p className="text-h2 text-brand-700">
                    {s.score.toFixed(1)}
                    <span className="text-body text-ink-600">/5</span>
                  </p>
                  <Link href={`/home?chat=${s.chat}`} className={`text-small ${linkClass}`}>
                    Review session<span className="sr-only">: {s.role}</span>
                  </Link>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function DomainKnowledge() {
  return (
    <>
      {domainTopics.map((d) => {
        const id = `dk-${d.domain.toLowerCase().replace(/[^a-z]+/g, "-")}`;
        return (
          <section key={d.domain} aria-labelledby={id} className="space-y-3">
            <h2 id={id} className="text-h3">
              {d.domain}
            </h2>
            <ul className="grid gap-4 md:grid-cols-3">
              {d.topics.map((t) => (
                <li key={t.title}>
                  <Card className="h-full space-y-2 p-4">
                    <h3 className="font-semibold">{t.title}</h3>
                    <ul className="list-disc space-y-1 pl-5 text-small text-ink-700">
                      {t.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <ButtonLink href={askHref("Quiz me on domain knowledge for my next interview")} variant="secondary">
        Quiz me in the chat
      </ButtonLink>
    </>
  );
}

function Communication() {
  return (
    <>
      {communicationGuides.map((g) => (
        <section key={g.id} aria-labelledby={g.id}>
          <Card className="space-y-3">
            <h2 id={g.id} className="text-h3">
              {g.title}
            </h2>
            <ol className="list-decimal space-y-1 pl-5 text-ink-700">
              {g.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <figure className="rounded-[var(--radius-control)] border border-border bg-canvas px-4 py-3">
              <figcaption className="caption flex items-center gap-1.5">
                <Icon name="chat" className="size-4" />
                Example answer
              </figcaption>
              <blockquote className="mt-1.5 text-ink-900">{g.example}</blockquote>
            </figure>
          </Card>
        </section>
      ))}
      <section aria-labelledby="mistakes" className="space-y-3">
        <h2 id="mistakes" className="text-h3">
          Common mistakes
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-ink-700">
          {commonMistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>
      <ButtonLink href={askHref("Help me answer 'Tell me about yourself' for a backend role")}>Practise with the assistant</ButtonLink>
    </>
  );
}

function PrepPacks() {
  return (
    <ul className="space-y-4">
      {applications.map((app) => {
        const job = getJob(app.jobId)!;
        const kit = roleKits[job.id];
        if (!kit) return null;
        return (
          <li key={app.id} id={job.id} className="scroll-mt-6">
            <Card className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="text-h3">
                  {job.title} at {job.company}
                </h2>
                {app.needsPrep && <Badge>Needs prep</Badge>}
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <h3 className="mb-1 font-semibold">Likely questions</h3>
                  <ul className="list-disc space-y-1 pl-5 text-small text-ink-700">
                    {kit.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold">Topics to brush up</h3>
                  <ul className="list-disc space-y-1 pl-5 text-small text-ink-700">
                    {kit.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-1 font-semibold">Company notes</h3>
                  <ul className="list-disc space-y-1 pl-5 text-small text-ink-700">
                    {(companyNotes[job.id] ?? []).map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={askHref(`Prep me for the ${job.title} interview at ${job.company}`)}>
                  Practise this pack<span className="sr-only">: {job.title} at {job.company}</span>
                </ButtonLink>
                <ButtonLink href={`/applications/${app.id}`} variant="secondary">
                  View application<span className="sr-only">: {job.title} at {job.company}</span>
                </ButtonLink>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

function SkillGaps() {
  return (
    <ul className="space-y-4">
      {skillGaps.map((g) => {
        const job = getJob(g.jobId)!;
        const pct = Math.round((g.have.length / (g.have.length + g.missing.length)) * 100);
        return (
          <li key={g.jobId}>
            <Card className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="text-h3">
                  <Link href={`/jobs/${job.id}`} className="text-ink-900 underline underline-offset-4 hover:text-brand-700">
                    {job.title} at {job.company}
                  </Link>
                </h2>
                <Badge tone="neutral">{pct}% match</Badge>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="mb-2 font-semibold">You have</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.have.map((s) => (
                      <li key={s} className="rounded-full border border-success-700 bg-white px-3 py-1 text-small text-ink-900">
                        <span aria-hidden="true" className="text-success-700">✓ </span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Missing</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.missing.map((s) => (
                      <li key={s} className="rounded-full border border-dashed border-border-strong bg-white px-3 py-1 text-small text-ink-900">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="mb-1 font-semibold">Your plan</h3>
                <ol className="list-decimal space-y-1 pl-5 text-small text-ink-700">
                  {g.plan.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

/** Real mock content for each Prepare feature page. */
export function PrepareContent({ slug }: { slug: string }) {
  switch (slug) {
    case "mock-interviews":
      return <MockInterviews />;
    case "domain-knowledge":
      return <DomainKnowledge />;
    case "interview-communication":
      return <Communication />;
    case "job-prep-packs":
      return <PrepPacks />;
    case "skill-gaps":
      return <SkillGaps />;
    case "resume-builder":
      return (
        <Suspense>
          <ResumeBuilder />
        </Suspense>
      );
    default:
      return null;
  }
}
