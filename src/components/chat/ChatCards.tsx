"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type ReactNode } from "react";
import { CompanyMark } from "@/components/applications/ApplicationList";
import { Button, Icon, ProgressBar, Skeleton, StatusPill, toast, type IconName, type Tone } from "@/components/ui";
import { applicationHref, applications, applyToJob, jobFor, stagePills, userApplications } from "@/data/applications";
import { useAllApplications, useAppliedJobs } from "@/data/hooks";
import { getJob } from "@/data/jobs";
import type { ChatCard } from "@/data/mockChat";
import { resumeVariants } from "@/data/resumeVariants";
import { roleKits } from "@/data/roleKits";
import { prepProgressStore, resumeChoiceStore, savedJobsStore, togglePrepTopic, toggleSavedJob } from "@/data/userState";
import { cn } from "@/lib/cn";
import { useLocalStore } from "@/lib/useLocalStore";

/** What a card can ask the chat to do. */
export type CardActions = {
  send: (text: string) => void;
  focusComposer: () => void;
  /** Only the newest feedback card in a running interview can be retried. */
  canRetry?: boolean;
};

function Shell({ icon, title, aside, children, className }: { icon: IconName; title: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={cn("overflow-hidden rounded-[var(--radius-card)] border border-border bg-white", className)}>
      <header className="flex items-center gap-2 border-b border-border bg-canvas/60 px-4 py-2.5">
        <Icon name={icon} className="size-4 text-brand-700" />
        <h3 id={id} className="flex-1 text-small font-semibold text-ink-900">
          {title}
        </h3>
        {aside}
      </header>
      {children}
    </section>
  );
}

/* ---------- Job matches ---------- */

function JobMatch({ jobId, actions }: { jobId: string; actions: CardActions }) {
  const job = getJob(jobId)!;
  const router = useRouter();
  const applied = useAppliedJobs();
  const saved = useLocalStore(savedJobsStore).includes(jobId);
  const existing = applications.find((a) => a.jobId === jobId) ?? userApplications(applied).find((a) => a.jobId === jobId);

  return (
    <li className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <CompanyMark name={job.company} />
        <div className="min-w-0">
          <p className="text-body font-semibold text-ink-900">
            <Link href={`/jobs/${job.id}`} className="hover:underline hover:underline-offset-4">
              {job.title}
            </Link>
          </p>
          <p className="text-small text-ink-600">
            {job.company} · {job.location} · {job.salary}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 pl-13 sm:pl-0">
        <Button size="sm" variant="secondary" onClick={() => actions.send(`Prep me for the ${job.title} interview at ${job.company}`)}>
          <Icon name="target" className="size-4" />
          Prepare
        </Button>
        {existing ? (
          <StatusPill tone="success">Applied</StatusPill>
        ) : (
          <Button
            size="sm"
            onClick={() => {
              applyToJob(jobId);
              toast(`Applied to ${job.title} at ${job.company} with a tailored resume.`, {
                action: { label: "View", onClick: () => router.push("/applications?status=pending") },
              });
            }}
          >
            <Icon name="send" className="size-4" />
            Apply
          </Button>
        )}
        <Button
          size="icon-sm"
          variant="ghost"
          aria-pressed={saved}
          aria-label={`Save ${job.title} at ${job.company}`}
          onClick={() => toast(toggleSavedJob(jobId) ? `Saved ${job.title}.` : `Removed ${job.title} from saved jobs.`)}
          className={saved ? "text-brand-700" : undefined}
        >
          <Icon name="bookmark" className="size-4" fill={saved ? "currentColor" : "none"} />
        </Button>
      </div>
    </li>
  );
}

function JobsCard({ jobIds, actions }: { jobIds: string[]; actions: CardActions }) {
  return (
    <Shell icon="briefcase" title="Job matches" aside={<Link href="/jobs" className="text-small font-semibold text-brand-700 hover:underline">All jobs</Link>}>
      <ul className="divide-y divide-border">
        {jobIds.map((id) => (
          <JobMatch key={id} jobId={id} actions={actions} />
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- Prep pack ---------- */

function PrepCard({ jobId }: { jobId: string }) {
  const job = getJob(jobId)!;
  const kit = roleKits[jobId];
  const done = useLocalStore(prepProgressStore)[jobId] ?? [];
  const count = kit.topics.filter((t) => done.includes(t)).length;

  return (
    <Shell icon="target" title={`Prep pack · ${job.title}`} aside={<span className="text-xs font-medium text-ink-600">{count} of {kit.topics.length} studied</span>}>
      <div className="grid gap-5 p-4 sm:grid-cols-2">
        <div className="space-y-2">
          <h4 className="caption">What the role needs</h4>
          <ul className="space-y-1.5 text-small">
            {kit.needs.map((n) => (
              <li key={n} className="flex gap-2">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-700" />
                {n}
              </li>
            ))}
          </ul>
        </div>
        <fieldset className="space-y-2">
          <legend className="caption mb-2">Topics to study</legend>
          <ProgressBar value={(count / kit.topics.length) * 100} label={`${job.title} topics studied`} />
          <ul className="space-y-0.5">
            {kit.topics.map((t) => {
              const checked = done.includes(t);
              return (
                <li key={t}>
                  <label className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-1.5 text-small transition-colors hover:bg-canvas">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePrepTopic(jobId, t)}
                      className="size-4 shrink-0 cursor-pointer rounded accent-brand-700"
                    />
                    <span className={checked ? "text-ink-600 line-through decoration-ink-400" : "text-ink-900"}>{t}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      </div>
      <details className="group border-t border-border">
        <summary className="flex min-h-11 items-center gap-2 px-4 text-small font-semibold text-ink-900 hover:bg-canvas/60">
          <Icon name="chevron" className="size-4 text-ink-600 transition-transform duration-150 group-open:rotate-90" />
          Likely questions ({kit.questions.length})
        </summary>
        <ol className="list-decimal space-y-1.5 px-4 pb-4 pl-10 text-small">
          {kit.questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </details>
    </Shell>
  );
}

/* ---------- Tailored resume ---------- */

function ResumeCard({ jobId }: { jobId: string }) {
  const job = getJob(jobId)!;
  const kit = roleKits[jobId];
  const variants = resumeVariants(jobId);
  const chosen = useLocalStore(resumeChoiceStore)[jobId];
  const [index, setIndex] = useState(chosen ?? 0);
  const [loading, setLoading] = useState(false);
  const variant = variants[index];

  function regenerate() {
    setLoading(true);
    setTimeout(() => {
      setIndex((i) => (i + 1) % variants.length);
      setLoading(false);
    }, 450);
  }

  return (
    <Shell
      icon="file"
      title={`Tailored resume · ${job.title}`}
      aside={chosen === index ? <StatusPill tone="success">In use</StatusPill> : undefined}
    >
      <div className="grid gap-px bg-border sm:grid-cols-2">
        <div className="space-y-2 bg-white p-4">
          <h4 className="caption">Before</h4>
          <ul className="space-y-1.5 text-small text-ink-600">
            {kit.before.map((b) => (
              <li key={b} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-ink-400" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2 bg-canvas p-4">
          <h4 className="caption flex items-center gap-2">
            After
            <span className="font-medium normal-case tracking-normal text-brand-800">· {variant.label}</span>
          </h4>
          {loading ? (
            <div className="space-y-2 pt-1" aria-hidden="true">
              <Skeleton className="w-11/12" />
              <Skeleton className="w-4/5" />
              <Skeleton className="w-3/4" />
            </div>
          ) : (
            <ul className="space-y-1.5 text-small text-ink-900 animate-fade">
              {variant.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-success-700" />
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-border px-4 py-3">
        <Button
          size="sm"
          disabled={loading || chosen === index}
          onClick={() => {
            resumeChoiceStore.write({ ...resumeChoiceStore.read(), [jobId]: index });
            toast(`Your ${job.title} resume now uses the “${variant.label}” version.`);
          }}
        >
          <Icon name="check" className="size-4" />
          {chosen === index ? "Using this version" : "Use this version"}
        </Button>
        <Button size="sm" variant="secondary" onClick={regenerate} disabled={loading}>
          <Icon name="refresh" className="size-4" />
          Regenerate
        </Button>
        <p aria-live="polite" className="ml-auto text-xs text-ink-600">
          {loading ? "Writing another version…" : `Version ${index + 1} of ${variants.length}`}
        </p>
      </div>
    </Shell>
  );
}

/* ---------- Application status ---------- */

function ApplicationsCard({ appIds }: { appIds: string[] }) {
  const all = useAllApplications();
  const apps = appIds.map((id) => all.find((a) => a.id === id)).filter((a) => !!a);
  return (
    <Shell icon="inbox" title="Application status" aside={<Link href="/applications" className="text-small font-semibold text-brand-700 hover:underline">All applications</Link>}>
      <ul className="divide-y divide-border">
        {apps.map((app) => {
          const job = jobFor(app);
          return (
            <li key={app.id} className="flex items-start gap-3 px-4 py-3">
              <CompanyMark name={job.company} />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Link href={applicationHref(app)} className="text-body font-semibold text-ink-900 hover:underline hover:underline-offset-4">
                    {job.title} <span className="font-normal text-ink-600">at {job.company}</span>
                  </Link>
                  {stagePills(app).map((p) => (
                    <StatusPill key={p.label} tone={p.tone}>
                      {p.label}
                    </StatusPill>
                  ))}
                </div>
                <p className="text-small text-ink-700">{app.nextStep}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}

/* ---------- Mock interview feedback ---------- */

export function scoreTone(score: number): Tone {
  return score >= 4 ? "success" : score === 3 ? "brand" : "warning";
}

function FeedbackCard({ card, actions }: { card: Extract<ChatCard, { kind: "feedback" }>; actions: CardActions }) {
  return (
    <details className="group rounded-[var(--radius-card)] border border-border bg-white" open={card.score <= 2}>
      <summary className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2">
        <Icon name="chevron" className="size-4 text-ink-600 transition-transform duration-150 group-open:rotate-90" />
        <span className="flex-1 text-small font-semibold text-ink-900">Feedback on question {card.question + 1}</span>
        <StatusPill tone={scoreTone(card.score)}>Score {card.score}/5</StatusPill>
      </summary>
      <div className="space-y-3 border-t border-border px-4 py-3 text-small">
        <p className="flex gap-2">
          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-success-700" />
          <span>
            <span className="font-semibold text-ink-900">Strength: </span>
            {card.strength}
          </span>
        </p>
        <p className="flex gap-2">
          <Icon name="target" className="mt-0.5 size-4 shrink-0 text-warning-700" />
          <span>
            <span className="font-semibold text-ink-900">To improve: </span>
            {card.improve}
          </span>
        </p>
        {actions.canRetry && (
          <Button size="sm" variant="secondary" onClick={() => actions.send("Try this answer again")}>
            <Icon name="refresh" className="size-4" />
            Try this answer again
          </Button>
        )}
      </div>
    </details>
  );
}

function ScorecardCard({ card, actions }: { card: Extract<ChatCard, { kind: "scorecard" }>; actions: CardActions }) {
  const job = getJob(card.jobId)!;
  const avg = card.scores.reduce((a, b) => a + b, 0) / card.scores.length;
  const strong = card.questions.filter((_, i) => card.scores[i] >= 4);
  const weak = card.questions.filter((_, i) => card.scores[i] <= 3);
  const short = (q: string) => (q.length > 70 ? `${q.slice(0, 68).trimEnd()}…` : q);

  return (
    <Shell icon="chart" title={`Scorecard · ${job.title} at ${job.company}`}>
      <div className="grid gap-6 p-4 sm:grid-cols-[160px_minmax(0,1fr)]">
        <div className="space-y-1">
          <p className="caption">Average</p>
          <p className="text-h1 tabular-nums text-ink-900">
            {avg.toFixed(1)}
            <span className="text-body font-medium text-ink-600"> / 5</span>
          </p>
          <StatusPill tone={avg >= 4 ? "success" : avg >= 3 ? "brand" : "warning"}>{avg >= 4 ? "Interview ready" : avg >= 3 ? "Getting there" : "Needs practice"}</StatusPill>
        </div>
        <ol className="space-y-2.5">
          {card.questions.map((q, i) => (
            <li key={i} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
              <span className="truncate text-small text-ink-700">
                Q{i + 1}. {short(q)}
              </span>
              <span className="text-small font-semibold tabular-nums text-ink-900">{card.scores[i]}/5</span>
              <ProgressBar value={card.scores[i] * 20} label={`Question ${i + 1} score`} showValue={false} className="col-span-2" />
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-px border-t border-border bg-border sm:grid-cols-2">
        <div className="space-y-2 bg-white p-4">
          <h4 className="caption">Strengths</h4>
          <ul className="space-y-1.5 text-small">
            {(strong.length ? strong.map((q) => `Strong answer to “${short(q)}”`) : ["You finished every question: that's the hardest part."]).map((s) => (
              <li key={s} className="flex gap-2">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-success-700" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-2 bg-white p-4">
          <h4 className="caption">To practise</h4>
          <ul className="space-y-1.5 text-small">
            {(weak.length ? weak.map((q) => `Re-answer “${short(q)}” using STAR`) : ["Add one measurable result to every answer."]).map((s) => (
              <li key={s} className="flex gap-2">
                <Icon name="target" className="mt-0.5 size-4 shrink-0 text-warning-700" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3">
        <Button size="sm" onClick={() => actions.send("Practise weak areas")}>
          <Icon name="refresh" className="size-4" />
          Practise weak areas
        </Button>
        <Button size="sm" variant="secondary" onClick={actions.focusComposer}>
          Back to chat
        </Button>
      </div>
    </Shell>
  );
}

/** Renders one card from a mock reply. */
export function ChatCardView({ card, actions }: { card: ChatCard; actions: CardActions }) {
  switch (card.kind) {
    case "jobs":
      return <JobsCard jobIds={card.jobIds} actions={actions} />;
    case "prep":
      return <PrepCard jobId={card.jobId} />;
    case "resume":
      return <ResumeCard jobId={card.jobId} />;
    case "applications":
      return <ApplicationsCard appIds={card.appIds} />;
    case "feedback":
      return <FeedbackCard card={card} actions={actions} />;
    case "scorecard":
      return <ScorecardCard card={card} actions={actions} />;
  }
}
