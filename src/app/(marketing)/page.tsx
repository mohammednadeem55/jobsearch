import { AppPreview, FeatureGrid, Section, type Feature } from "@/components/marketing";
import { ButtonLink, Card, Container, Icon } from "@/components/ui";

const features: Feature[] = [
  { icon: "chat", title: "Chat or talk to prepare", body: "Everything starts with a conversation. Type or speak, and the assistant guides you through each step." },
  { icon: "target", title: "Prep for one specific job", body: "Paste a job posting and get a prep pack built from that role, that company and the skills they ask for." },
  { icon: "mic", title: "Realistic mock interviews", body: "Practise technical, HR and managerial rounds with an AI interviewer, then get clear feedback on every answer." },
  { icon: "file", title: "A resume for every job", body: "Your resume is rewritten for each role, highlighting what that company is looking for." },
  { icon: "send", title: "Apply in one step", body: "Send your tailored resume to the company when you're ready, and track every application." },
  { icon: "chart", title: "See where you stand", body: "A dashboard shows what you've applied to, what's pending and which interviews still need prep." },
];

const steps = [
  { title: "Sign up and say hello", body: "Tell the assistant what role you want. Filling in your profile is optional." },
  { title: "Pick a job", body: "Choose a posting. We read the role, the company and the skills they ask for." },
  { title: "Practise the interview", body: "Run mock rounds until you're confident, with feedback after each answer." },
  { title: "Apply with a tailored resume", body: "Send a resume written for that job and track the response." },
];

const faqs = [
  { q: "Who is Jobsearch for?", a: "People looking for IT jobs in India, from freshers to experienced professionals." },
  { q: "Do I have to fill in a long profile first?", a: "No. You can start chatting straight away and add profile details when they help." },
  { q: "What does it cost?", a: "Signing up and browsing jobs is free. Interview prep for a specific job is a one-time fee of about $2." },
  { q: "Which languages are supported?", a: "English for now. More languages are planned." },
];

export default function LandingPage() {
  return (
    <>
      <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
        {/* Soft radial glow plus a faint dot grid that fades out toward the edges. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_70%_20%,var(--color-brand-100)_0%,transparent_70%),radial-gradient(40%_50%_at_10%_80%,var(--color-brand-50)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(var(--color-brand-200)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)] opacity-70"
        />
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="space-y-6 animate-enter">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3 py-1 text-sm font-medium text-brand-800 shadow-[var(--shadow-xs)] backdrop-blur">
              <Icon name="sparkle" className="size-4 text-brand-700" />
              For IT job seekers in India
            </p>
            <h1 id="hero-heading" className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Clear the interview for the job you actually want.
            </h1>
            <p className="max-w-xl text-lg text-ink-600">
              Chat with an AI coach that preps you for a specific job and company, runs mock
              interviews, and writes a resume tailored to that role.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/signup" size="lg">Get started free</ButtonLink>
              <ButtonLink href="/#how-it-works" size="lg" variant="secondary">See how it works</ButtonLink>
            </div>
          </div>
          <AppPreview />
        </Container>
      </section>

      <Section id="features" title="Everything you need to get hired" intro="One assistant for preparing, applying and tracking, built around real job postings.">
        <FeatureGrid features={features} />
      </Section>

      <Section id="how-it-works" title="How it works" muted>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Card interactive className="h-full space-y-2">
                <p className="grid size-8 place-items-center rounded-full bg-brand-700 text-sm font-semibold text-white">
                  <span className="sr-only">Step </span>
                  {i + 1}
                </p>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-ink-600">{step.body}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="pricing" title="Simple pricing">
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="space-y-3">
            <h3 className="text-lg font-semibold">Free</h3>
            <p className="text-3xl font-semibold">$0</p>
            <ul className="list-disc space-y-1 pl-5 text-ink-600">
              <li>Chat with the assistant</li>
              <li>Browse jobs and track applications</li>
              <li>Your dashboard and profile</li>
            </ul>
          </Card>
          <Card className="space-y-3 border-brand-700 ring-1 ring-brand-700">
            <h3 className="text-lg font-semibold">Interview prep</h3>
            <p className="text-3xl font-semibold">
              ~$2 <span className="text-base font-normal text-ink-600">per interview, one time</span>
            </p>
            <ul className="list-disc space-y-1 pl-5 text-ink-600">
              <li>Prep pack for that job and company</li>
              <li>Unlimited mock rounds with feedback</li>
              <li>Tailored resume sent to the company</li>
            </ul>
          </Card>
        </div>
      </Section>

      <Section id="faq" title="Questions" muted>
        <div className="max-w-3xl divide-y divide-border rounded-[var(--radius-card)] border border-border bg-white shadow-[var(--shadow-sm)]">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-3 font-medium">
                {f.q}
                <Icon name="plus" className="size-5 shrink-0 text-brand-700 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="pb-4 text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden bg-gradient-to-br from-brand-700 to-navy-900 py-16 text-white">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 id="cta-heading" className="text-3xl font-semibold text-white">Your next interview starts here</h2>
            <p className="text-brand-100">Sign up free and tell us which job you&apos;re going for.</p>
          </div>
          <ButtonLink href="/signup" size="lg" variant="inverse">
            Sign up free
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
