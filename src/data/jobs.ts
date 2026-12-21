/** Mock job postings until a real source is wired up. */
export const domains = [
  "Software development",
  "Data",
  "Cloud & DevOps",
  "QA & testing",
  "IT support",
  "Cybersecurity",
] as const;

export type Domain = (typeof domains)[number];

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  domain: Domain;
  experience: string;
  salary: string; // INR, lakhs per annum
  posted: string;
  about: string;
  responsibilities: string[];
  skills: string[];
};

export const jobs: Job[] = [
  {
    id: "fe-1",
    title: "Frontend Engineer",
    company: "Acme Fintech",
    location: "Bengaluru",
    domain: "Software development",
    experience: "2–4 years",
    salary: "₹12–18 LPA",
    posted: "3 days ago",
    about: "Acme Fintech runs a payments and lending app used by 4 million small businesses across India. The web team owns the merchant dashboard and checkout.",
    responsibilities: [
      "Build merchant dashboard features in React and TypeScript",
      "Keep checkout fast and accessible (WCAG 2.2 AA)",
      "Work with backend engineers on payment APIs",
      "Review code and improve the shared component library",
    ],
    skills: ["React", "TypeScript", "Accessibility", "Web performance", "REST APIs", "Testing (Jest, Playwright)"],
  },
  {
    id: "be-1",
    title: "Backend Developer (Java)",
    company: "Initech Cloud",
    location: "Chennai",
    domain: "Software development",
    experience: "1–3 years",
    salary: "₹8–14 LPA",
    posted: "1 week ago",
    about: "Initech Cloud builds billing and subscription software for SaaS companies, processing over 1 million invoices a month.",
    responsibilities: [
      "Design and build REST APIs in Java and Spring Boot",
      "Write unit and integration tests",
      "Tune SQL queries and caching",
      "Join a light on-call rotation",
    ],
    skills: ["Java 17", "Spring Boot", "SQL", "Redis", "Docker", "JUnit"],
  },
  {
    id: "mb-1",
    title: "Android Developer",
    company: "Stark Payments",
    location: "Mumbai",
    domain: "Software development",
    experience: "1–3 years",
    salary: "₹10–16 LPA",
    posted: "5 days ago",
    about: "Stark Payments makes a UPI wallet with 10 million downloads, focused on fast and safe payments for first-time smartphone users.",
    responsibilities: [
      "Build new screens in Kotlin and Jetpack Compose",
      "Improve app start time and crash rate",
      "Integrate payment and identity SDKs securely",
      "Ship weekly Play Store releases",
    ],
    skills: ["Kotlin", "Jetpack Compose", "MVVM", "Coroutines", "Android Keystore", "UPI"],
  },
  {
    id: "da-1",
    title: "Data Analyst",
    company: "Northwind Retail",
    location: "Hyderabad",
    domain: "Data",
    experience: "0–2 years",
    salary: "₹6–9 LPA",
    posted: "2 days ago",
    about: "Northwind Retail runs 320 grocery and home stores across South India plus a growing online store.",
    responsibilities: [
      "Build weekly sales and stock dashboards in Power BI",
      "Answer business questions with SQL",
      "Analyse promotions and A/B tests",
      "Present findings to store and category managers",
    ],
    skills: ["SQL", "Excel", "Power BI", "Statistics", "Storytelling with data", "Python (nice to have)"],
  },
  {
    id: "de-1",
    title: "Data Engineer",
    company: "Hooli Insights",
    location: "Bengaluru (hybrid)",
    domain: "Data",
    experience: "2–5 years",
    salary: "₹14–22 LPA",
    posted: "4 days ago",
    about: "Hooli Insights provides marketing analytics to 200+ consumer brands, built on a cloud data platform.",
    responsibilities: [
      "Build and maintain batch and streaming pipelines",
      "Model data in the warehouse for analysts",
      "Monitor data quality and pipeline costs",
      "Automate deployments of pipeline code",
    ],
    skills: ["Python", "SQL", "Apache Spark", "Airflow", "Snowflake or BigQuery", "Kafka"],
  },
  {
    id: "do-1",
    title: "DevOps Engineer",
    company: "Umbrella Logistics",
    location: "Noida",
    domain: "Cloud & DevOps",
    experience: "2–5 years",
    salary: "₹12–20 LPA",
    posted: "1 week ago",
    about: "Umbrella Logistics moves 150,000 parcels a day and runs its tracking platform on AWS and Kubernetes.",
    responsibilities: [
      "Own CI/CD pipelines for 40+ services",
      "Run and scale Kubernetes clusters",
      "Manage infrastructure as code with Terraform",
      "Improve monitoring, alerting and incident response",
    ],
    skills: ["Kubernetes", "Docker", "Terraform", "AWS", "GitHub Actions", "Prometheus & Grafana"],
  },
  {
    id: "cl-1",
    title: "Cloud Engineer (AWS)",
    company: "Cyberdyne Systems",
    location: "Pune",
    domain: "Cloud & DevOps",
    experience: "1–3 years",
    salary: "₹9–15 LPA",
    posted: "6 days ago",
    about: "Cyberdyne Systems is an IT services firm moving enterprise clients from on-premise data centres to AWS.",
    responsibilities: [
      "Plan and run workload migrations to AWS",
      "Set up networking, IAM and backups",
      "Write CloudFormation or Terraform templates",
      "Track and reduce cloud costs for clients",
    ],
    skills: ["AWS (EC2, S3, VPC, IAM)", "Linux", "Terraform", "Networking basics", "Bash or Python", "AWS certification (nice to have)"],
  },
  {
    id: "qa-1",
    title: "QA Automation Engineer",
    company: "Globex Health",
    location: "Pune (hybrid)",
    domain: "QA & testing",
    experience: "3–5 years",
    salary: "₹10–16 LPA",
    posted: "3 days ago",
    about: "Globex Health builds hospital management and telemedicine software used by 1,200 clinics.",
    responsibilities: [
      "Build and maintain Playwright end-to-end suites",
      "Write API tests for patient and billing services",
      "Keep the CI test pipeline fast and stable",
      "Test with privacy-safe synthetic patient data",
    ],
    skills: ["Playwright or Selenium", "TypeScript or Java", "API testing", "CI/CD", "Test design", "SQL"],
  },
  {
    id: "it-1",
    title: "IT Support Engineer",
    company: "Wonka Foods",
    location: "Kolkata",
    domain: "IT support",
    experience: "0–2 years",
    salary: "₹3.5–5.5 LPA",
    posted: "Today",
    about: "Wonka Foods is a packaged foods company with 2,500 employees across 3 factories and a head office.",
    responsibilities: [
      "Resolve hardware, software and network tickets",
      "Set up laptops and user accounts for new joiners",
      "Manage Microsoft 365 and Active Directory",
      "Keep asset and ticket records up to date",
    ],
    skills: ["Windows and macOS support", "Active Directory", "Microsoft 365", "Networking basics", "Ticketing (ServiceNow or Jira)", "Clear communication"],
  },
  {
    id: "sec-1",
    title: "Security Analyst (SOC L1)",
    company: "Oscorp Insurance",
    location: "Gurugram",
    domain: "Cybersecurity",
    experience: "1–3 years",
    salary: "₹7–12 LPA",
    posted: "2 days ago",
    about: "Oscorp Insurance protects data for 6 million policyholders and runs a 24/7 security operations centre.",
    responsibilities: [
      "Monitor alerts in the SIEM and triage incidents",
      "Investigate phishing and suspicious logins",
      "Escalate confirmed incidents with clear notes",
      "Help tune detection rules to cut false positives",
    ],
    skills: ["SIEM (Splunk or Sentinel)", "Networking and TCP/IP", "Windows event logs", "Phishing analysis", "MITRE ATT&CK", "Security+ or CEH (nice to have)"],
  },
];

export function getJob(id: string) {
  return jobs.find((j) => j.id === id);
}
