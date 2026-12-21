import { FeatureGrid, Section, type Feature } from "@/components/marketing";
import { Badge, ButtonLink, Card, Container } from "@/components/ui";

const features: Feature[] = [
  { icon: "💬", title: "Chat or talk to prepare", body: "Everything starts with a conversation. Type or speak, and the assistant guides you through each step." },
  { icon: "🎯", title: "Prep for one specific job", body: "Paste a job posting and get a prep pack built from that role, that company and the skills they ask for." },
  { icon: "🎙️", title: "Realistic mock interviews", body: "Practise technical, HR and managerial rounds with an AI interviewer, then get clear feedback on every answer." },
  { icon: "📄", title: "A resume for every job", body: "Your resume is rewritten for each role, highlighting what that company is looking for." },
  { icon: "📨", title: "Apply in one step", body: "Send your tailored resume to the company when you're ready, and track every application." },
  { icon: "📊", title: "See where you stand", body: "A dashboard shows what you've applied to, what's pending and which interviews still need prep." },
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
      <section aria-labelledby="hero-heading" className="bg-gradient-to-b from-brand-50 to-white">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="space-y-6">
            <Badge>For IT job seekers in India</Badge>
            <h1 id="hero-heading" className="text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              Clear the interview for the job you actually want.
            </h1>
            <p className="text-lg text-ink-600">
              Chat with an AI coach that preps you for a specific job and company, runs mock
              interviews, and writes a resume tailored to that role.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/signup" size="lg">Get started free</ButtonLink>
              <ButtonLink href="/#how-it-works" size="lg" variant="secondary">See how it works</ButtonLink>
            </div>
          </div>
          <Card className="space-y-3 bg-white" aria-hidden="true">
            <p className="text-xs font-semibold text-ink-600">Preview</p>
            <div className="rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
              I have an interview for Frontend Engineer at Acme Fintech on Tuesday.
            </div>
            <div className="ml-auto max-w-[90%] rounded-2xl bg-brand-700 px-4 py-3 text-sm text-white">
              Great. They focus on React performance and system design. Want to start with a 20-minute technical round?
            </div>
          </Card>
        </Container>
      </section>

      <Section id="features" title="Everything you need to get hired" intro="One assistant for preparing, applying and tracking, built around real job postings.">
        <FeatureGrid features={features} />
      </Section>

      <Section id="how-it-works" title="How it works" muted>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Card className="h-full space-y-2">
                <p className="text-sm font-semibold text-brand-700">Step {i + 1}</p>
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
        <div className="max-w-3xl divide-y divide-border rounded-[var(--radius-card)] border border-border bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-3 font-medium">
                {f.q}
                <span aria-hidden="true" className="text-brand-700 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section aria-labelledby="cta-heading" className="bg-brand-700 py-16 text-white">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 id="cta-heading" className="text-3xl font-semibold">Your next interview starts here</h2>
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
