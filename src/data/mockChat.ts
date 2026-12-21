/**
 * Mock assistant for the home chat until the AI is connected.
 * Matches intent with simple keywords and answers with the mock jobs and
 * companies. Replace getMockReply with a call to the chat API later.
 *
 * Reply format: plain text, blank lines between paragraphs, "- " lines are
 * shown as a bulleted list, and [label](/path) is shown as a link.
 */
import { jobs, type Job } from "./jobs";
import { profileTasks } from "./dashboard";

export type ChatState = {
  mode: "idle" | "offer" | "interview";
  job?: string;
  step?: number;
  scores?: number[];
};

export const initialChatState: ChatState = { mode: "idle" };

type RoleKit = {
  needs: string[];
  questions: string[];
  topics: string[];
  domain: string[];
  summary: string;
  bullets: string[];
  technical: [string, string];
};

const kits: Record<string, RoleKit> = {
  "fe-1": {
    needs: ["React and TypeScript in production", "Accessible, responsive UI (WCAG 2.2 AA)", "Performance work: Core Web Vitals, bundle size", "Working with REST APIs and payment flows"],
    questions: ["How does React decide when to re-render, and how would you stop needless re-renders?", "Walk me through building an accessible modal dialog.", "How would you make a slow transactions page load faster?", "Tell me about a UI bug that reached production and how you fixed it."],
    topics: ["React hooks and memoisation", "Keyboard focus and ARIA", "Web Vitals (LCP, INP, CLS)", "Handling money safely in the UI (rounding, currencies)"],
    domain: ["Payments flow: authorise, capture, settle, refund", "Idempotency keys stop double charges on retries", "Show amounts in minor units and format per locale (₹1,23,456.00)", "PCI DSS: card data never touches your own frontend code, use the gateway's hosted fields", "Fintech UIs need clear error and pending states for every transaction"],
    summary: "Frontend engineer with 3 years building fast, accessible React and TypeScript apps. Shipped payment and dashboard features used by 200k+ customers.",
    bullets: ["Cut checkout page load time by 38% by code-splitting and lazy-loading payment widgets.", "Rebuilt the transaction history table to WCAG 2.2 AA, raising accessibility audit score from 71 to 98.", "Built a shared component library in TypeScript adopted by 4 product teams."],
    technical: ["How does React decide when to re-render, and how would you stop needless re-renders?", "How would you make a slow transactions page load faster?"],
  },
  "da-1": {
    needs: ["Strong SQL (joins, window functions)", "Excel / Google Sheets and a BI tool (Power BI or Tableau)", "Basic statistics and A/B test reading", "Turning numbers into a clear story for managers"],
    questions: ["Write a query to find the top 3 products by revenue in each region.", "How would you find out why sales dropped 12% last week?", "Explain the difference between mean and median, and when each misleads.", "Tell me about a time your analysis changed a decision."],
    topics: ["SQL window functions (RANK, ROW_NUMBER)", "Retail KPIs: basket size, conversion, sell-through", "Dashboard design basics", "A/B testing and significance"],
    domain: ["Key retail metrics: average order value, conversion rate, stock turnover, footfall", "Seasonality matters: compare to the same week last year, not last week", "Cohort analysis shows whether customers come back", "Clean data first: duplicates, returns and cancelled orders skew revenue"],
    summary: "Data analyst skilled in SQL, Power BI and Excel, turning sales data into clear actions. Comfortable presenting findings to non-technical teams.",
    bullets: ["Built a Power BI sales dashboard used weekly by 12 store managers.", "Found a pricing error through SQL analysis that recovered ₹8 lakh in monthly revenue.", "Automated a weekly Excel report, saving the team 5 hours a week."],
    technical: ["Write a query to find the top 3 products by revenue in each region.", "How would you find out why sales dropped 12% last week?"],
  },
  "qa-1": {
    needs: ["Test automation with Selenium or Playwright", "API testing (Postman, REST Assured)", "CI pipelines and flaky-test management", "Healthcare compliance awareness"],
    questions: ["How do you decide what to automate and what to test manually?", "How would you deal with a flaky end-to-end test?", "Design test cases for a patient appointment booking form.", "Tell me about a critical bug you caught before release."],
    topics: ["Page Object Model", "Test pyramid", "API contract testing", "Test data privacy for health records"],
    domain: ["Patient data is sensitive: use masked or synthetic test data, never real records", "HIPAA and India's DPDP Act shape how data is stored and logged", "Audit trails must be tested, not just features", "Downtime risk is high, so regression suites must be reliable"],
    summary: "QA automation engineer with 4 years building reliable Playwright and API test suites for regulated products.",
    bullets: ["Raised automated regression coverage from 35% to 80%, cutting release testing from 3 days to 1.", "Reduced flaky test rate from 12% to under 2% by fixing waits and test data setup.", "Added API contract tests that caught 20+ breaking changes before release."],
    technical: ["How would you deal with a flaky end-to-end test?", "Design test cases for a patient appointment booking form."],
  },
  "be-1": {
    needs: ["Java 17+ and Spring Boot", "REST API design and SQL databases", "Basics of cloud deployment (Docker, AWS)", "Writing tests (JUnit, Mockito)"],
    questions: ["Explain how Spring dependency injection works.", "How would you design a rate limiter for an API?", "What happens when two requests update the same database row?", "Tell me about a production issue you debugged."],
    topics: ["Spring Boot internals", "Transactions and isolation levels", "Caching with Redis", "Docker and basic AWS services"],
    domain: ["Cloud services need multi-tenancy: keep each customer's data separate", "Design APIs to be idempotent and versioned", "Observability: logs, metrics and traces", "Scaling: stateless services behind a load balancer"],
    summary: "Backend developer working in Java and Spring Boot, building reliable REST APIs and cloud services.",
    bullets: ["Built a Spring Boot billing API handling 1M+ requests a day at p95 under 120 ms.", "Added Redis caching that cut database load by 45%.", "Wrote JUnit and integration tests that took coverage from 40% to 78%."],
    technical: ["Explain how Spring dependency injection works.", "What happens when two requests update the same database row?"],
  },
  "do-1": {
    needs: ["CI/CD (GitHub Actions, Jenkins)", "Docker and Kubernetes", "Terraform and a major cloud", "Monitoring and on-call"],
    questions: ["How would you design a zero-downtime deployment?", "A pod keeps restarting. How do you debug it?", "How do you manage secrets in a pipeline?", "Tell me about an outage you handled."],
    topics: ["Kubernetes basics", "Terraform state", "Blue/green and canary releases", "Prometheus and Grafana"],
    domain: ["Logistics runs 24/7: plan for peak loads at festivals and sale days", "Tracking systems need high availability", "Cost control: right-size and autoscale", "Incident response: runbooks and blameless postmortems"],
    summary: "DevOps engineer automating builds, deployments and infrastructure on AWS and Kubernetes.",
    bullets: ["Moved 30 services to Kubernetes, cutting deploy time from 40 to 8 minutes.", "Wrote Terraform modules that made new environments take 1 hour instead of 2 days.", "Set up alerting that halved mean time to recovery."],
    technical: ["How would you design a zero-downtime deployment?", "A pod keeps restarting. How do you debug it?"],
  },
  "mb-1": {
    needs: ["Kotlin and Jetpack Compose", "Android lifecycle and architecture (MVVM)", "Secure storage and payments SDKs", "Play Store releases"],
    questions: ["Explain the Android activity lifecycle.", "How would you store a user's payment token securely?", "How do you keep a Compose screen from recomposing too often?", "Tell me about an app crash you fixed."],
    topics: ["Coroutines and Flow", "Compose state", "Android Keystore", "Offline-first data"],
    domain: ["UPI flows: intent-based payments and status callbacks", "Never store card data on device; use tokens", "Handle poor networks and retries gracefully", "RBI rules on device binding and two-factor checks"],
    summary: "Android developer building secure, fast payment apps in Kotlin and Jetpack Compose.",
    bullets: ["Built a UPI payment flow with a 99.2% success rate.", "Cut app start time by 35% by deferring heavy SDK setup.", "Reduced crash rate from 1.8% to 0.3% using Crashlytics data."],
    technical: ["Explain the Android activity lifecycle.", "How would you store a user's payment token securely?"],
  },
};

const hrQuestion = "Let's start with an HR question: tell me about yourself, and why this role?";

const jobKeywords: [string, string[]][] = [
  ["fe-1", ["frontend", "front-end", "front end", "react", "acme"]],
  ["da-1", ["data analyst", "analyst", "sql", "northwind"]],
  ["qa-1", ["qa", "test", "automation", "globex"]],
  ["be-1", ["backend", "back-end", "java", "spring", "initech"]],
  ["do-1", ["devops", "kubernetes", "umbrella"]],
  ["mb-1", ["android", "mobile", "kotlin", "stark"]],
];

function findJob(text: string): Job | undefined {
  const t = text.toLowerCase();
  const hit = jobKeywords.find(([, words]) => words.some((w) => t.includes(w)));
  return hit ? jobs.find((j) => j.id === hit[0]) : undefined;
}

const has = (t: string, words: string[]) => words.some((w) => t.includes(w));
const jobById = (id?: string) => jobs.find((j) => j.id === id) ?? jobs[0];
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

function questionsFor(job: Job) {
  const kit = kits[job.id];
  return [hrQuestion, ...kit.technical, "Last one, behavioural: tell me about a time you disagreed with a teammate. What did you do?"];
}

/** Score an answer 1–5 from simple signals: length, numbers, structure, ownership. */
function scoreAnswer(answer: string) {
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  let score = 1;
  if (words >= 15) score++;
  if (words >= 40) score++;
  if (/\d/.test(answer)) score++;
  if (/\b(because|so|result|as a result|which|for example|i (led|built|fixed|decided|owned))\b/i.test(answer)) score++;
  return Math.min(score, 5);
}

function feedback(answer: string, score: number) {
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  const strength =
    /\d/.test(answer) ? "you backed it up with a number, which makes it believable."
    : words >= 40 ? "you gave a full answer with real detail."
    : words >= 15 ? "your answer was clear and to the point."
    : "you answered directly.";
  const improve =
    words < 15 ? "Say more: aim for 4–6 sentences with one concrete example."
    : !/\d/.test(answer) ? "Add a result with a number (time saved, % improved, users affected)."
    : "Finish with what you learned or would do differently. Interviewers like reflection.";
  return `Strength: ${strength}\nTo improve: ${improve}\nScore: ${score}/5`;
}

function prepPack(job: Job) {
  const kit = kits[job.id];
  return [
    `Here's your prep pack for ${job.title} at ${job.company} (${job.location}, ${job.experience}).`,
    `What the role needs:\n${list(kit.needs)}`,
    `Likely questions:\n${list(kit.questions)}`,
    `Topics to brush up:\n${list(kit.topics)}`,
    `Want to try a 4-question mock interview for this role now? Say "yes" to start, or "stop" any time to end it.`,
  ].join("\n\n");
}

function startInterview(job: Job): { reply: string; state: ChatState } {
  return {
    reply: `Great, mock interview for ${job.title} at ${job.company}. I'll ask 4 questions, one at a time, and give feedback after each. Type "stop" to end early.\n\nQuestion 1 of 4: ${questionsFor(job)[0]}`,
    state: { mode: "interview", job: job.id, step: 0, scores: [] },
  };
}

function continueInterview(text: string, state: ChatState): { reply: string; state: ChatState } {
  const job = jobById(state.job);
  const questions = questionsFor(job);
  const step = state.step ?? 0;
  const score = scoreAnswer(text);
  const scores = [...(state.scores ?? []), score];
  const fb = feedback(text, score);

  if (step + 1 < questions.length) {
    return {
      reply: `${fb}\n\nQuestion ${step + 2} of ${questions.length}: ${questions[step + 1]}`,
      state: { ...state, step: step + 1, scores },
    };
  }

  const avg = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
  const weakest = scores.indexOf(Math.min(...scores));
  return {
    reply: [
      fb,
      `That's the end of your mock interview for ${job.title} at ${job.company}.`,
      `Average score: ${avg}/5 (${scores.map((s, i) => `Q${i + 1}: ${s}`).join(", ")})`,
      `Two things to practise:\n- Question ${weakest + 1}: re-answer it using STAR (Situation, Task, Action, Result).\n- Add one measurable result to every answer, even an estimate.`,
      `Say "mock interview" to go again, or ask me to tailor your resume for this role.`,
    ].join("\n\n"),
    state: { mode: "idle", job: job.id },
  };
}

function resume(job: Job) {
  const kit = kits[job.id];
  return [
    `Here's your resume tailored for ${job.title} at ${job.company}.`,
    `Summary:\n${kit.summary}`,
    `Experience bullets, rewritten to lead with results:\n${list(kit.bullets)}`,
    `Swap in your real numbers. If you [upload your current resume](/profile), I can rewrite the rest of it too.`,
  ].join("\n\n");
}

function domain(job: Job) {
  return [
    `Domain knowledge for ${job.title} at ${job.company} (${job.domain}):`,
    list(kits[job.id].domain),
    `Want me to quiz you on these? Say "mock interview".`,
  ].join("\n\n");
}

function communication(job?: Job) {
  const role = job ? `${job.title} role at ${job.company}` : "role";
  return [
    `For "Tell me about yourself", use Present → Past → Future, in about 60–90 seconds:`,
    list([
      "Present: what you do now and one strength.",
      "Past: one or two achievements that prove it, with numbers.",
      "Future: why this role and company is the next step.",
    ]),
    `Example: "I'm a frontend engineer at a fintech startup, focused on fast, accessible React apps. Last year I cut our checkout load time by 38% and led an accessibility fix that took our audit score from 71 to 98. I'm excited about the ${role} because I want to work on payments at a bigger scale."`,
    `For "Tell me about a time…" questions, use STAR: Situation, Task, Action, Result. Spend most of your time on Action and Result.`,
  ].join("\n\n");
}

function profile() {
  const missing = profileTasks.filter((t) => !t.done).map((t) => t.label);
  const done = profileTasks.length - missing.length;
  return [
    `Your profile is ${Math.round((done / profileTasks.length) * 100)}% complete. Still missing:`,
    list(missing),
    `Adding these lets me match you to better jobs and tailor your resume. [Open your profile](/profile)`,
  ].join("\n\n");
}

function matches(text: string) {
  const picked = findJob(text);
  const options = picked ? [picked, ...jobs.filter((j) => j.domain === picked.domain && j.id !== picked.id)] : jobs.slice(0, 3);
  const reasons: Record<string, string> = {
    "fe-1": "matches your React and TypeScript skills, and they're hiring now.",
    "da-1": "entry-level friendly and a good fit if you know SQL and Excel.",
    "qa-1": "strong fit if you have automation experience; hybrid in Pune.",
    "be-1": "good for Java developers with 1–3 years of experience.",
    "do-1": "fits if you've worked with Docker, CI/CD or cloud.",
    "mb-1": "fits Kotlin developers interested in payments.",
  };
  const top = (options.length >= 2 ? options : [...options, ...jobs.filter((j) => !options.includes(j))]).slice(0, 3);
  return [
    `Here are jobs that match you:`,
    list(top.map((j) => `${j.title} at ${j.company}, ${j.location} (${j.experience}): ${reasons[j.id]}`)),
    `Say "prep me for" one of these and I'll build a prep pack. [See all jobs](/jobs)`,
  ].join("\n\n");
}

const fallback = [
  `I can help with:`,
  list([
    `Prepping for a job: "Prep me for the Data Analyst role at Northwind Retail"`,
    `A mock interview with feedback: "Start a mock interview"`,
    `Tailoring your resume: "Tailor my resume for a Frontend Engineer job"`,
    `Finding jobs: "Find jobs that match me"`,
  ]),
  `I can also explain domain knowledge or how to answer "Tell me about yourself".`,
].join("\n\n");

export function getMockReply(text: string, state: ChatState): { reply: string; state: ChatState } {
  const t = text.toLowerCase().trim();

  if (state.mode === "interview") {
    if (/^(stop|end|quit|exit)\b/.test(t)) {
      return { reply: `Mock interview stopped. Say "mock interview" whenever you want to try again.`, state: { mode: "idle", job: state.job } };
    }
    return continueInterview(text, state);
  }

  const job = findJob(t);
  const current = job ?? (state.job ? jobById(state.job) : undefined);

  if (state.mode === "offer" && /^(yes|yeah|yep|sure|ok|okay|start|let'?s go|go)\b/.test(t)) {
    return startInterview(jobById(state.job));
  }
  if (has(t, ["mock", "interview round", "hr round", "start an interview", "start interview", "practice interview"]) && !has(t, ["prep", "prepare"])) {
    return startInterview(current ?? jobs[0]);
  }
  if (has(t, ["resume", "cv"])) {
    return { reply: resume(current ?? jobs[0]), state: { mode: "idle", job: (current ?? jobs[0]).id } };
  }
  if (has(t, ["tell me about yourself", "communicat", "how to talk", "how do i talk", "how to answer", "star method"])) {
    return { reply: communication(current), state: { ...state, mode: "idle" } };
  }
  if (has(t, ["domain", "concept", "what should i know", "industry"])) {
    return { reply: domain(current ?? jobs[0]), state: { mode: "idle", job: (current ?? jobs[0]).id } };
  }
  if (has(t, ["profile"])) {
    return { reply: profile(), state: { ...state, mode: "idle" } };
  }
  if (has(t, ["find", "match", "jobs", "openings", "vacanc"])) {
    return { reply: matches(t), state: { ...state, mode: "idle" } };
  }
  if (has(t, ["prep", "prepare", "interview"]) || job) {
    const target = current ?? jobs[0];
    return { reply: prepPack(target), state: { mode: "offer", job: target.id } };
  }
  return { reply: fallback, state: { ...state, mode: "idle" } };
}
