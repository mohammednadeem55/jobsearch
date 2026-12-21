/** Mock content for the Prepare pages. Role-specific prep lives in roleKits.ts. */
import type { Domain } from "./jobs";

export const mockSessions = [
  { id: "m1", round: "Technical", role: "Frontend Engineer at Acme Fintech", date: "20 Dec 2026", score: 3.8, note: "Strong on React; weak on web performance metrics.", chat: "c1" },
  { id: "m2", round: "HR", role: "General HR round", date: "18 Dec 2026", score: 3.3, note: "Good structure; reframe \"why are you leaving\" around growth.", chat: "c2" },
  { id: "m3", round: "Managerial", role: "Data Analyst at Northwind Retail", date: "14 Dec 2026", score: 4.1, note: "Clear stakeholder stories with numbers.", chat: "c3" },
  { id: "m4", round: "Technical", role: "DevOps Engineer at Umbrella Logistics", date: "9 Dec 2026", score: 2.9, note: "Needs Kubernetes and Terraform depth.", chat: "c4" },
];

export const domainTopics: { domain: Domain; topics: { title: string; points: string[] }[] }[] = [
  {
    domain: "Software development",
    topics: [
      { title: "Data structures and algorithms", points: ["Arrays, hash maps, trees and graphs cover most questions", "Say the time and space complexity of every answer", "Talk through a brute-force idea first, then improve it"] },
      { title: "System design basics", points: ["Start with requirements and scale (users, requests per second)", "Know load balancers, caches, queues and databases", "Discuss trade-offs: consistency vs availability"] },
      { title: "Clean code and testing", points: ["Small functions with clear names", "Unit tests for logic, integration tests for wiring", "Code review is about the code, not the person"] },
    ],
  },
  {
    domain: "Data",
    topics: [
      { title: "SQL", points: ["Joins, GROUP BY and HAVING", "Window functions: ROW_NUMBER, RANK, LAG", "Explain how you'd check your query is correct"] },
      { title: "Statistics", points: ["Mean vs median and outliers", "A/B tests: sample size and significance", "Correlation is not causation"] },
      { title: "Business metrics", points: ["Conversion, retention, average order value", "Always compare to a baseline (last year, control group)", "Tell the story: insight, impact, recommendation"] },
    ],
  },
  {
    domain: "Cloud & DevOps",
    topics: [
      { title: "Containers and Kubernetes", points: ["Images vs containers; keep images small", "Pods, Deployments, Services and Ingress", "Debugging: describe, logs, events"] },
      { title: "CI/CD", points: ["Build, test, scan, deploy stages", "Blue/green and canary releases", "Keep secrets in a vault, never in the repo"] },
      { title: "Cloud fundamentals", points: ["VPCs, subnets and security groups", "IAM: least privilege", "Cost control: autoscaling and right-sizing"] },
    ],
  },
  {
    domain: "QA & testing",
    topics: [
      { title: "Test strategy", points: ["The test pyramid: many unit, fewer UI tests", "Risk-based testing: test what breaks most or costs most", "Shift left: test early with developers"] },
      { title: "Automation", points: ["Page Object Model keeps UI tests maintainable", "Stable selectors and no fixed sleeps", "Run tests in CI on every pull request"] },
      { title: "API testing", points: ["Check status codes, body and headers", "Test edge cases and bad input", "Contract tests catch breaking changes"] },
    ],
  },
  {
    domain: "IT support",
    topics: [
      { title: "Troubleshooting", points: ["Ask, reproduce, isolate, fix, confirm", "Check the simple things first: power, cables, restart", "Write down what you tried in the ticket"] },
      { title: "Windows and accounts", points: ["Active Directory users, groups and password resets", "Group Policy basics", "Microsoft 365: mailboxes, licences, Teams"] },
      { title: "Networking basics", points: ["IP, DNS and DHCP", "ping, ipconfig, tracert and nslookup", "Wi-Fi vs wired issues"] },
    ],
  },
  {
    domain: "Cybersecurity",
    topics: [
      { title: "Security basics", points: ["CIA triad: confidentiality, integrity, availability", "Common attacks: phishing, brute force, malware", "Defence in depth"] },
      { title: "SOC work", points: ["SIEM alerts: triage, investigate, escalate", "Key Windows event IDs: 4624, 4625, 4688", "Map findings to MITRE ATT&CK"] },
      { title: "Incident response", points: ["Prepare, detect, contain, eradicate, recover, learn", "Keep a clear timeline", "Report serious incidents to CERT-In within 6 hours"] },
    ],
  },
];

export const communicationGuides = [
  {
    id: "tmay",
    title: "Tell me about yourself",
    steps: ["Present: your current role and one strength", "Past: one or two achievements with numbers", "Future: why this role is your next step"],
    example:
      "I'm a frontend developer at PixelCraft Studio, where I build React dashboards for SaaS clients. Last year I cut page load times by 30% for our biggest client and set up our first automated tests. I'm applying to Acme Fintech because I want to work on one product at scale, and payments is the area I'm most excited about.",
  },
  {
    id: "star",
    title: "Behavioural questions: STAR",
    steps: ["Situation: set the scene in one or two sentences", "Task: what you had to achieve", "Action: what you did (most of your answer)", "Result: the outcome, with a number if you can"],
    example:
      "Situation: our checkout page took 6 seconds to load on mobile. Task: get it under 3 seconds before the festival sale. Action: I measured it, code-split the payment widgets, lazy-loaded offers and cached the cart API. Result: load time dropped 38% and checkout drop-off fell 12%.",
  },
  {
    id: "project",
    title: "Explaining a project",
    steps: ["The problem and who it was for", "Your role and the key decisions you made", "The result and what you'd do differently"],
    example:
      "I built a sales dashboard for 12 store managers who were using messy spreadsheets. I owned the SQL and Power BI work and chose weekly views because managers planned stock weekly. It saves them about 5 hours a week. Next time I'd interview users earlier.",
  },
];

export const commonMistakes = [
  "Reciting your resume line by line instead of telling a story",
  "Answers that run over 2 minutes",
  "Saying \"we\" so much the interviewer can't tell what you did",
  "Speaking badly about a past manager or company",
  "No numbers: say how much, how many or how fast",
  "Not asking any questions at the end",
];

export const companyNotes: Record<string, string[]> = {
  "fe-1": ["Values fast, accessible UI; ask about their design system", "Interview has a live coding round in React", "Recently launched a small-business lending product"],
  "da-1": ["Data-driven culture; managers use weekly dashboards", "Expect a SQL test and a case study", "Expanding online; ask how stores and online data connect"],
  "be-1": ["Cares about reliability and tests", "Expect a system design question about billing", "Uses Java 17, Spring Boot and AWS"],
  "qa-1": ["Regulated health product; privacy matters", "Ask how they handle test data", "Moving from Selenium to Playwright"],
  "do-1": ["Peak load at festival season", "Runs 40+ services on Kubernetes", "Ask about on-call and incident reviews"],
  "sec-1": ["24/7 SOC with shift rotation", "Uses Splunk; Microsoft Sentinel is coming", "Values clear written incident notes"],
};

export type SkillGap = { jobId: string; have: string[]; missing: string[]; plan: string[] };

export const skillGaps: SkillGap[] = [
  {
    jobId: "fe-1",
    have: ["React", "TypeScript", "REST APIs", "Testing (Jest)"],
    missing: ["Accessibility (WCAG 2.2)", "Web performance (Core Web Vitals)"],
    plan: ["Week 1: audit one of your projects with axe and fix the issues", "Week 2: measure LCP and INP with Lighthouse and improve one page"],
  },
  {
    jobId: "da-1",
    have: ["SQL", "Excel"],
    missing: ["Power BI", "Statistics for A/B tests", "Retail metrics"],
    plan: ["Week 1: build a Power BI dashboard on a public retail dataset", "Week 2: learn A/B test basics and write up one analysis"],
  },
  {
    jobId: "do-1",
    have: ["Docker", "GitHub Actions", "Linux and Bash"],
    missing: ["Kubernetes", "Terraform", "Prometheus and Grafana"],
    plan: ["Days 1–5: deploy an app on minikube", "Days 6–9: create AWS resources with Terraform", "Days 10–14: add monitoring and publish the project on GitHub"],
  },
  {
    jobId: "sec-1",
    have: ["Networking basics", "Linux"],
    missing: ["SIEM (Splunk)", "Windows event logs", "MITRE ATT&CK"],
    plan: ["Week 1: Splunk's free Fundamentals course", "Week 2: practise on free blue-team labs (for example, Blue Team Labs Online)"],
  },
];

export const baseResume = {
  headline: "Frontend Developer · 3 years · React, TypeScript",
  summary: "Frontend developer building fast, accessible web apps in React and TypeScript for SaaS clients.",
  experience: [
    { role: "Frontend Developer", company: "PixelCraft Studio", period: "2023–present", bullets: ["Built React dashboards for 3 SaaS clients", "Cut page load times by 30%", "Set up automated tests with Jest"] },
    { role: "Intern", company: "BrightApps", period: "2022–2023", bullets: ["Built reusable UI components", "Wrote unit tests"] },
  ],
  skills: ["React", "TypeScript", "JavaScript", "HTML and CSS", "Jest", "Git"],
  education: "B.Tech, Computer Science, 2022",
};
