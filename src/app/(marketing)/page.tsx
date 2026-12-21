import { AppPreview, FeatureGrid, Section, type Feature } from "@/components/marketing";
import { Badge, ButtonLink, Container, Icon } from "@/components/ui";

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

const plans = [
  { name: "Free", price: "$0", unit: "forever", cta: "Get started", featured: false, items: ["Chat with the assistant", "Browse jobs and track applications", "Your dashboard and profile"] },
  { name: "Interview prep", price: "~$2", unit: "per interview, one time", cta: "Start preparing", featured: true, items: ["Prep pack for that job and company", "Unlimited mock rounds with feedback", "Tailored resume sent to the company"] },
];

const faqs = [
  { q: "Who is Jobsearch for?", a: "People looking for IT jobs in India, from freshers to experienced professionals." },
  { q: "Do I have to fill in a long profile first?", a: "No. You can start chatting straight away and add profile details when they help." },
  { q: "What does it cost?", a: "Signing up and browsing jobs is free. Interview prep for a specific job is a one-time fee of about $2." },
  { q: "Which languages are supported?", a: "English for now. More languages are planned." },
];

const roles = ["Frontend", "Backend", "Data", "DevOps", "QA", "Security", "Mobile"];

export default function LandingPage() {
  return (
    <>
      <section aria-labelledby="hero-heading">
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
          <div className="space-y-6 animate-enter">
            <p className="caption text-brand-700">For IT job seekers in India</p>
            <h1 id="hero-heading" className="text-h1 sm:text-display">
              Clear the interview for the job you actually want.
            </h1>
            <p className="max-w-xl text-lead text-ink-600">
              Chat with an AI coach that preps you for a specific job and company, runs mock
              interviews, and writes a resume tailored to that role.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="/signup" size="lg">Get started free</ButtonLink>
              <ButtonLink href="/#how-it-works" size="lg" variant="secondary">See how it works</ButtonLink>
            </div>
            <p className="flex items-center gap-2 text-small text-ink-600">
              <Icon name="check" className="size-4 text-success-700" />
              Free to start. No long profile needed.
            </p>
          </div>
          <AppPreview />
        </Container>
        <Container className="pb-16">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-8 text-small text-ink-600">
            <span className="font-medium text-ink-900">Prepares you for</span>
            {roles.map((r) => (
              <span key={r}>{r}</span>
            ))}
            <span>and more roles</span>
          </div>
        </Container>
      </section>

      <Section id="features" eyebrow="Features" title="Everything you need to get hired" intro="One assistant for preparing, applying and tracking, built around real job postings.">
        <FeatureGrid features={features} />
      </Section>

      <Section id="how-it-works" eyebrow="How it works" title="From sign-up to offer in four steps">
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="space-y-2 border-t border-border-mid pt-5">
              <p className="text-small font-semibold tabular-nums text-brand-700">
                <span className="sr-only">Step </span>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-h3">{step.title}</h3>
              <p className="text-ink-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="pricing" eyebrow="Pricing" title="Simple pricing" intro="Start free. Pay only when you have a real interview to prepare for.">
        <div className="grid max-w-4xl gap-4 md:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={plan.featured ? "flex flex-col rounded-[var(--radius-card)] border border-brand-700 p-6 shadow-[var(--shadow-sm)] sm:p-8" : "flex flex-col rounded-[var(--radius-card)] border border-border p-6 sm:p-8"}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-h3">{plan.name}</h3>
                {plan.featured && <Badge tone="brand">Most useful</Badge>}
              </div>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="text-h1 tabular-nums">{plan.price}</span>
                <span className="text-small text-ink-600">{plan.unit}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-3 text-ink-700">
                    <Icon name="check" className="mt-1 size-4 shrink-0 text-success-700" />
                    {item}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/signup" variant={plan.featured ? "primary" : "secondary"} className="mt-8 w-full">
                {plan.cta}
              </ButtonLink>
            </div>
          ))}
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Questions">
        <div className="max-w-3xl divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-medium text-ink-900 hover:text-brand-700">
                {f.q}
                <Icon name="plus" className="size-5 shrink-0 text-ink-500 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-5 text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section aria-labelledby="cta-heading" className="border-t border-border py-16 sm:py-20">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 id="cta-heading" className="text-h1">Your next interview starts here</h2>
            <p className="text-lead text-ink-600">Sign up free and tell us which job you&apos;re going for.</p>
          </div>
          <ButtonLink href="/signup" size="lg">
            Sign up free
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
