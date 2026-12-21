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

export type ChatState = {
  mode: "idle" | "offer" | "interview";
  job?: string;
  step?: number;
  scores?: number[];
};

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
  const profileTasks = profileTasksFor(readProfile());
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
    "sec-1": "a good first security role if you know networking and logs.",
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
