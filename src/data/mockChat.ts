/**
 * Mock assistant for the home chat until the AI is connected.
 * Matches intent with simple keywords and answers with the mock jobs and
 * companies. Replace getMockReply with a call to the chat API later.
 *
 * Reply format: plain text, blank lines between paragraphs, "- " lines are
 * shown as a bulleted list, and [label](/path) is shown as a link.
 */
import { jobs as allJobs, type Job } from "./jobs";
import { roleKits as kits } from "./roleKits";
import { profileTasksFor, readProfile } from "./profile";
import { applications, appliedJobsStore, userApplications } from "./applications";

export type ChatState = {
  mode: "idle" | "offer" | "interview";
  job?: string;
  step?: number;
  scores?: number[];
  /** The questions for the current interview (all four, or only the weak ones). */
  questions?: string[];
  /** Questions that scored 3 or less in the last interview, for "Practise weak areas". */
  weak?: string[];
};

/** Rich content shown under (or, for feedback, above) an assistant message. */
export type ChatCard =
  | { kind: "jobs"; jobIds: string[] }
  | { kind: "prep"; jobId: string }
  | { kind: "resume"; jobId: string }
  | { kind: "applications"; appIds: string[] }
  | { kind: "feedback"; question: number; score: number; strength: string; improve: string }
  | { kind: "scorecard"; jobId: string; questions: string[]; scores: number[] };

export type MockReply = {
  reply: string;
  state: ChatState;
  cards?: ChatCard[];
  /** Suggested next messages, shown as buttons under the reply. */
  quick?: string[];
};

/** What the interview UI needs to know about the interview in progress. */
export function interviewInfo(state: ChatState) {
  if (state.mode !== "interview") return null;
  const job = jobById(state.job);
  const total = questionsFor(job, state).length;
  return { job, step: state.step ?? 0, total };
}

// The chat only talks about roles it has prep content for.
const jobs = allJobs.filter((j) => j.id in kits);

export const initialChatState: ChatState = { mode: "idle" };


const hrQuestion = "Let's start with an HR question: tell me about yourself, and why this role?";

const jobKeywords: [string, string[]][] = [
  ["fe-1", ["frontend", "front-end", "front end", "react", "acme"]],
  ["da-1", ["data analyst", "analyst", "sql", "northwind"]],
  ["qa-1", ["qa", "test", "automation", "globex"]],
  ["be-1", ["backend", "back-end", "java", "spring", "initech"]],
  ["do-1", ["devops", "kubernetes", "umbrella"]],
  ["mb-1", ["android", "mobile", "kotlin", "stark"]],
  ["sec-1", ["security", "soc", "cyber", "oscorp"]],
];

function findJob(text: string): Job | undefined {
  const t = text.toLowerCase();
  const hit = jobKeywords.find(([, words]) => words.some((w) => t.includes(w)));
  return hit ? jobs.find((j) => j.id === hit[0]) : undefined;
}

const has = (t: string, words: string[]) => words.some((w) => t.includes(w));
const jobById = (id?: string) => jobs.find((j) => j.id === id) ?? jobs[0];
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

const behavioural = "Behavioural: tell me about a time you disagreed with a teammate. What did you do?";

function questionsFor(job: Job, state?: ChatState) {
  if (state?.questions?.length) return state.questions;
  return [hrQuestion, ...kits[job.id].technical, behavioural];
}

function hintFor(job: Job, question: string) {
  if (question === hrQuestion) return "Use Present → Past → Future in 60–90 seconds: what you do now, one achievement with a number, and why this role.";
  if (question === behavioural) return "Use STAR: the Situation, your Task, the Action you took, and the Result. Keep the conflict respectful and end with what you learned.";
  return `Think about: ${kits[job.id].topics.slice(0, 2).join(" and ")}. Explain your reasoning out loud and give one real example.`;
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

function feedback(answer: string, score: number): { strength: string; improve: string } {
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
  return { strength: strength.charAt(0).toUpperCase() + strength.slice(1), improve };
}

function prepPack(job: Job): MockReply {
  return {
    reply: `Here's your prep pack for ${job.title} at ${job.company} (${job.location}, ${job.experience}). Tick off topics as you study them; I'll remember your progress.`,
    cards: [{ kind: "prep", jobId: job.id }],
    quick: ["Start mock interview", "Tailor my resume for this role", "Domain knowledge for this role", "Not now"],
    state: { mode: "offer", job: job.id },
  };
}

const interviewQuick = ["Give me a hint", "End interview"];

function startInterview(job: Job, questions?: string[]): MockReply {
  const state: ChatState = { mode: "interview", job: job.id, step: 0, scores: [], questions };
  const qs = questionsFor(job, state);
  const what = questions ? `a ${qs.length}-question practice round on your weak areas` : `${qs.length} questions`;
  return {
    reply: `Mock interview for ${job.title} at ${job.company}: ${what}, one at a time, with feedback after each. Answer in your own words, type or use the mic.\n\nQuestion 1 of ${qs.length}: ${qs[0]}`,
    quick: interviewQuick,
    state,
  };
}

function continueInterview(text: string, state: ChatState): MockReply {
  const job = jobById(state.job);
  const questions = questionsFor(job, state);
  const step = state.step ?? 0;
  const score = scoreAnswer(text);
  const scores = [...(state.scores ?? []), score];
  const card: ChatCard = { kind: "feedback", question: step, score, ...feedback(text, score) };

  if (step + 1 < questions.length) {
    return {
      reply: `Question ${step + 2} of ${questions.length}: ${questions[step + 1]}`,
      cards: [card],
      quick: interviewQuick,
      state: { ...state, step: step + 1, scores },
    };
  }

  const weak = questions.filter((_, i) => scores[i] <= 3);
  return {
    reply: `That's the end of your mock interview for ${job.title} at ${job.company}. Here's how you did.`,
    cards: [card, { kind: "scorecard", jobId: job.id, questions, scores }],
    state: { mode: "idle", job: job.id, weak },
  };
}

/** "Try this answer again": go back one question and drop its score. */
function retryQuestion(state: ChatState): MockReply {
  const job = jobById(state.job);
  const questions = questionsFor(job, state);
  const step = Math.max(0, (state.step ?? 1) - 1);
  return {
    reply: `Sure, take another go at it.\n\nQuestion ${step + 1} of ${questions.length}: ${questions[step]}`,
    quick: interviewQuick,
    state: { ...state, step, scores: (state.scores ?? []).slice(0, step) },
  };
}

function resume(job: Job): MockReply {
  return {
    reply: `I've rewritten your experience bullets for ${job.title} at ${job.company} so they lead with results. Compare them with your current ones, then pick a version.`,
    cards: [{ kind: "resume", jobId: job.id }],
    quick: ["Start mock interview", "Find jobs that match me"],
    state: { mode: "idle", job: job.id },
  };
}

function domain(job: Job) {
  return [
    `Domain knowledge for ${job.title} at ${job.company} (${job.domain}):`,
    list(kits[job.id].domain),
    `Want me to quiz you on these?`,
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
  const profileTasks = profileTasksFor(readProfile());
  const missing = profileTasks.filter((t) => !t.done).map((t) => t.label);
  const done = profileTasks.length - missing.length;
  return [
    `Your profile is ${Math.round((done / profileTasks.length) * 100)}% complete. Still missing:`,
    list(missing),
    `Adding these lets me match you to better jobs and tailor your resume. [Open your profile](/profile)`,
  ].join("\n\n");
}

function matches(text: string): MockReply {
  const picked = findJob(text);
  const options = picked ? [picked, ...jobs.filter((j) => j.domain === picked.domain && j.id !== picked.id)] : jobs.slice(0, 3);
  const reasons: Record<string, string> = {
    "fe-1": "matches your React and TypeScript skills, and they're hiring now.",
    "da-1": "entry-level friendly and a good fit if you know SQL and Excel.",
    "qa-1": "strong fit if you have automation experience; hybrid in Pune.",
    "be-1": "good for Java developers with 1–3 years of experience.",
    "do-1": "fits if you've worked with Docker, CI/CD or cloud.",
    "mb-1": "fits Kotlin developers interested in payments.",
    "sec-1": "a good first security role if you know networking and logs.",
  };
  const top = (options.length >= 2 ? options : [...options, ...jobs.filter((j) => !options.includes(j))]).slice(0, 3);
  return {
    reply: `Here are ${top.length} jobs that match your profile. Prepare for one, apply with a tailored resume, or save it for later.`,
    cards: [{ kind: "jobs", jobIds: top.map((j) => j.id) }],
    quick: ["Show my applications", "What should I fix in my profile?"],
    state: { mode: "idle" },
  };
}

function applicationsReply(text: string): MockReply {
  const job = findJob(text);
  const all = [...userApplications(appliedJobsStore.read()), ...applications];
  const picked = job ? all.filter((a) => a.jobId === job.id) : all;
  const apps = picked.length ? picked : all;
  return {
    reply: job && picked.length ? `Here's where your ${job.title} application stands.` : `You have ${all.length} applications. Here's where each one stands.`,
    cards: [{ kind: "applications", appIds: apps.slice(0, 4).map((a) => a.id) }],
    quick: ["Prep me for my next interview", "Find jobs that match me"],
    state: { mode: "idle", job: job?.id },
  };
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

const generalQuick = ["Find jobs that match me", "Start mock interview", "Tailor my resume", "Show my applications"];
const text = (reply: string, state: ChatState, quick?: string[]): MockReply => ({ reply, state, quick });

export function getMockReply(input: string, state: ChatState): MockReply {
  const t = input.toLowerCase().trim();

  if (state.mode === "interview") {
    if (/^(stop|end|quit|exit)\b/.test(t)) {
      return text(`Mock interview stopped. Start again whenever you're ready.`, { mode: "idle", job: state.job }, ["Start mock interview", "Tailor my resume for this role"]);
    }
    const job = jobById(state.job);
    if (/^(hint|give me a hint)/.test(t)) {
      const q = questionsFor(job, state)[state.step ?? 0];
      return text(`Hint: ${hintFor(job, q)}\n\nWhen you're ready, answer the question above.`, state, ["End interview"]);
    }
    if (/^try (this|that) answer again/.test(t) && (state.step ?? 0) > 0) return retryQuestion(state);
    return continueInterview(input, state);
  }

  const job = findJob(t);
  const current = job ?? (state.job ? jobById(state.job) : undefined);

  if (/^practi[sc]e weak areas/.test(t)) {
    const target = current ?? jobs[0];
    return state.weak?.length
      ? startInterview(target, state.weak)
      : text(`Nice: none of your answers scored 3 or below, so there's nothing weak to drill. Want a fresh round?`, state, ["Start mock interview", "Tailor my resume for this role"]);
  }
  if (state.mode === "offer" && /^(no|not now|later|nope)\b/.test(t)) {
    return text(`No problem. Your prep pack is saved, so you can come back to it any time.`, { mode: "idle", job: state.job }, generalQuick);
  }
  if (state.mode === "offer" && /^(yes|yeah|yep|sure|ok|okay|start|let'?s go|go)\b/.test(t)) {
    return startInterview(jobById(state.job));
  }
  if (has(t, ["mock", "interview round", "hr round", "start an interview", "start interview", "practice interview"]) && !has(t, ["prep", "prepare"])) {
    return startInterview(current ?? jobs[0]);
  }
  if (has(t, ["resume", "cv"])) {
    return resume(current ?? jobs[0]);
  }
  if (has(t, ["tell me about yourself", "communicat", "how to talk", "how do i talk", "how to answer", "star method"])) {
    return text(communication(current), { ...state, mode: "idle" }, ["Start mock interview", "Find jobs that match me"]);
  }
  if (has(t, ["domain", "concept", "what should i know", "industry"])) {
    const target = current ?? jobs[0];
    return text(domain(target), { mode: "idle", job: target.id }, ["Start mock interview", "Tailor my resume for this role"]);
  }
  if (has(t, ["profile"])) {
    return text(profile(), { ...state, mode: "idle" }, ["Find jobs that match me", "Tailor my resume"]);
  }
  if (has(t, ["application", "status", "applied"])) {
    return applicationsReply(t);
  }
  if (has(t, ["find", "match", "jobs", "openings", "vacanc"])) {
    return matches(t);
  }
  if (has(t, ["next interview"])) {
    return prepPack(jobs.find((j) => j.id === "fe-1") ?? jobs[0]);
  }
  if (has(t, ["prep", "prepare", "interview"]) || job) {
    return prepPack(current ?? jobs[0]);
  }
  return text(fallback, { ...state, mode: "idle" }, generalQuick);
}
