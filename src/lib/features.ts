/**
 * The prep features we offer. Drives the "Prepare" section of the left nav
 * and the /prepare/[feature] pages. Add a feature here and it shows up in both.
 */
export type Feature = {
  slug: string;
  label: string;
  icon: string;
  summary: string;
  starter: string; // a prompt the user can send to the chat to begin
};

export const features: Feature[] = [
  {
    slug: "mock-interviews",
    label: "Mock interviews",
    icon: "🎙️",
    summary: "Practise technical, HR and managerial rounds with an AI interviewer and get feedback on every answer.",
    starter: "Start a mock technical interview for my next job",
  },
  {
    slug: "domain-knowledge",
    label: "Domain knowledge",
    icon: "📚",
    summary: "Learn the concepts, tools and business context a role and company expect you to know.",
    starter: "What domain knowledge do I need for a fintech frontend role?",
  },
  {
    slug: "interview-communication",
    label: "How to talk in interviews",
    icon: "🗣️",
    summary: "Structure your answers, explain your projects clearly and handle tricky questions with confidence.",
    starter: "Help me answer 'Tell me about yourself' for a backend role",
  },
  {
    slug: "job-prep-packs",
    label: "Job prep packs",
    icon: "🎯",
    summary: "A prep plan built from one job posting: likely questions, skills to brush up and what the company values.",
    starter: "Build a prep pack for the Frontend Engineer role at Acme Fintech",
  },
  {
    slug: "skill-gaps",
    label: "Skill gaps",
    icon: "🧭",
    summary: "See which skills a job asks for that you're missing, and a short plan to close the gap.",
    starter: "Compare my skills with the Data Analyst job at Northwind Retail",
  },
  {
    slug: "resume-builder",
    label: "Resume builder",
    icon: "📄",
    summary: "Generate a resume tailored to each job, ready to send to the company.",
    starter: "Tailor my resume for the QA Automation Engineer job",
  },
];

export function getFeature(slug: string) {
  return features.find((f) => f.slug === slug);
}
