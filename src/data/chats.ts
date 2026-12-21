/** Saved mock conversations behind "Recent chats" in the left nav. */
export type SavedMessage = { role: "user" | "assistant"; text: string };
export type SavedChat = { id: string; title: string; messages: SavedMessage[] };

export const recentChats: SavedChat[] = [
  {
    id: "c1",
    title: "Acme Fintech frontend prep",
    messages: [
      { role: "user", text: "Prep me for the Frontend Engineer interview at Acme Fintech" },
      {
        role: "assistant",
        text: "Here's your prep pack for Frontend Engineer at Acme Fintech (Bengaluru, 2–4 years).\n\nWhat the role needs:\n- React and TypeScript in production\n- Accessible, responsive UI (WCAG 2.2 AA)\n- Performance work: Core Web Vitals, bundle size\n- Working with REST APIs and payment flows\n\nLikely questions:\n- How does React decide when to re-render?\n- Walk me through building an accessible modal dialog.\n- How would you make a slow transactions page load faster?\n\nWant to try a mock interview for this role? Say \"yes\" to start.",
      },
      { role: "user", text: "What should I know about payments before the interview?" },
      {
        role: "assistant",
        text: "Domain knowledge for Frontend Engineer at Acme Fintech:\n\n- Payments flow: authorise, capture, settle, refund\n- Idempotency keys stop double charges on retries\n- Show amounts in minor units and format per locale (₹1,23,456.00)\n- Card data never touches your own frontend code; use the gateway's hosted fields",
      },
      { role: "user", text: "How do I explain my checkout project?" },
      {
        role: "assistant",
        text: "Use STAR and lead with the result:\n\n- Situation: checkout took 6 seconds to load on mobile\n- Task: get it under 3 seconds before the festival sale\n- Action: code-split the payment widgets, lazy-loaded offers, cached the cart API\n- Result: load time fell 38% and drop-off at checkout fell 12%\n\nKeep it under 2 minutes and be ready for \"what would you do differently?\"",
      },
    ],
  },
  {
    id: "c2",
    title: "Mock HR round",
    messages: [
      { role: "user", text: "Run a 15-minute mock HR round" },
      {
        role: "assistant",
        text: "Great, mock HR round. I'll ask questions one at a time and give feedback after each.\n\nQuestion 1 of 3: Tell me about yourself.",
      },
      {
        role: "user",
        text: "I'm a frontend developer with 2 years of experience at PixelCraft. I built React dashboards for 3 clients and cut load times by 30%. I'm looking for a product company where I can own features end to end.",
      },
      {
        role: "assistant",
        text: "Strength: clear structure and a real number.\nTo improve: name the kind of product you want to work on, so it sounds targeted.\nScore: 4/5\n\nQuestion 2 of 3: Why are you leaving your current job?",
      },
      { role: "user", text: "Honestly the pay is low and my manager is difficult." },
      {
        role: "assistant",
        text: "Strength: honest.\nTo improve: never criticise a manager. Talk about what you're moving towards: \"I've learned a lot, and now I want to own features end to end at a product company.\"\nScore: 2/5\n\nQuestion 3 of 3: What are your salary expectations?",
      },
      { role: "user", text: "Based on my research for this role in Bengaluru, I'm looking at 12 to 14 LPA, but I'm flexible for the right role." },
      {
        role: "assistant",
        text: "Strength: researched range, said with confidence.\nTo improve: mention you'd like to understand the full package too.\nScore: 4/5\n\nSummary: average score 3.3/5.\n\nTwo things to practise:\n- Reframe \"why are you leaving\" around growth, not complaints.\n- Add one line on what you want next to \"tell me about yourself\".",
      },
    ],
  },
  {
    id: "c3",
    title: "Resume for Data Analyst",
    messages: [
      { role: "user", text: "Tailor my resume for a Data Analyst job" },
      {
        role: "assistant",
        text: "Here's your resume tailored for Data Analyst at Northwind Retail.\n\nSummary:\nData analyst skilled in SQL, Power BI and Excel, turning sales data into clear actions. Comfortable presenting findings to non-technical teams.\n\nExperience bullets:\n- Built a Power BI sales dashboard used weekly by 12 store managers.\n- Found a pricing error through SQL analysis that recovered ₹8 lakh in monthly revenue.\n- Automated a weekly Excel report, saving the team 5 hours a week.",
      },
      { role: "user", text: "I don't have retail experience. Is that a problem?" },
      {
        role: "assistant",
        text: "Not a big one for a 0–2 year role. Show you can learn the domain:\n\n- Do a small project on a public retail dataset (for example, sales by store and season)\n- Learn the key metrics: average order value, conversion rate, stock turnover\n- Mention it in your summary: \"Built a retail sales analysis on 500k transactions\"",
      },
      { role: "user", text: "Add that to my resume" },
      {
        role: "assistant",
        text: "Added to Projects:\n\n- Retail sales analysis (personal project): analysed 500k transactions in SQL and Power BI, found that 18% of revenue came from weekend promotions, and suggested a stock plan for top-selling items.\n\nYou can see every version in the [Resume builder](/prepare/resume-builder).",
      },
    ],
  },
  {
    id: "c4",
    title: "DevOps skill gaps",
    messages: [
      { role: "user", text: "Compare my skills with the DevOps Engineer job at Umbrella Logistics" },
      {
        role: "assistant",
        text: "You already have:\n- Docker\n- GitHub Actions\n- Linux and Bash\n\nYou're missing:\n- Kubernetes (asked for in the posting)\n- Terraform\n- Prometheus and Grafana",
      },
      { role: "user", text: "Give me a plan for the next 2 weeks" },
      {
        role: "assistant",
        text: "Two-week plan, about 1.5 hours a day:\n\n- Days 1–5: Kubernetes basics. Deploy a small app on minikube with a Deployment, Service and Ingress.\n- Days 6–9: Terraform. Create a VPC and an EC2 instance on the AWS free tier, then destroy it.\n- Days 10–12: Add Prometheus and Grafana to your minikube app and build one dashboard.\n- Days 13–14: Write it up as a GitHub project and add it to your resume.",
      },
      { role: "user", text: "Thanks!" },
      {
        role: "assistant",
        text: "Good luck! See your full list in [Skill gaps](/prepare/skill-gaps), and ask me for a mock DevOps interview when you're ready.",
      },
    ],
  },
  {
    id: "c5",
    title: "Tell me about yourself",
    messages: [
      { role: "user", text: "Help me answer 'Tell me about yourself' for a backend role" },
      {
        role: "assistant",
        text: "Use Present → Past → Future, in 60–90 seconds:\n\n- Present: what you do now and one strength\n- Past: one or two achievements with numbers\n- Future: why this role is the next step",
      },
      {
        role: "user",
        text: "I'm a Java developer. I worked on billing APIs. I want to join Initech.",
      },
      {
        role: "assistant",
        text: "Good start. Here's a stronger version:\n\n\"I'm a Java developer at a SaaS startup, where I build billing APIs in Spring Boot. Last year I added Redis caching that cut database load by 45%, and I wrote the integration tests that took coverage from 40% to 78%. I'd love to join Initech Cloud because billing at your scale is exactly the problem I enjoy.\"",
      },
      { role: "user", text: "How long should it be?" },
      {
        role: "assistant",
        text: "About 60–90 seconds, or 150–200 words spoken. Practise it out loud 3 times and record yourself once. Cut anything that doesn't support why you fit this role.",
      },
    ],
  },
];

export function getChat(id: string | null) {
  return recentChats.find((c) => c.id === id);
}
