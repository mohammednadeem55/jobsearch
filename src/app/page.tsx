import { Badge, ButtonLink, Card, Container } from "@/components/ui";

const steps = [
  {
    title: "Pick a job",
    body: "Choose a real posting. We read the role, the company and the skills they ask for.",
  },
  {
    title: "Practise the interview",
    body: "Chat or talk with an AI interviewer that asks the questions this company is likely to ask.",
  },
  {
    title: "Apply with a tailored resume",
    body: "Get a resume written for that job and send it to the company when you're ready.",
  },
];

export default function HomePage() {
  return (
    <Container className="space-y-16">
      <section aria-labelledby="hero-heading" className="max-w-3xl space-y-6 pt-6">
        <Badge>Early preview</Badge>
        <h1
          id="hero-heading"
          className="text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl"
        >
          Clear the interview for the job you actually want.
        </h1>
        <p className="text-lg text-ink-600">
          Mock interviews built from a specific job posting, feedback on every
          answer, and a resume tailored to that role.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/practice" size="lg">
            Start a practice interview
          </ButtonLink>
          <ButtonLink href="/jobs" size="lg" variant="secondary">
            Browse jobs
          </ButtonLink>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="space-y-6">
        <h2 id="how-heading" className="text-2xl font-semibold">
          How it works
        </h2>
        <ol className="grid gap-4 sm:grid-cols-3">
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
      </section>
    </Container>
  );
}
