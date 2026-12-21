/** Mock job postings until a real source is wired up. */
export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  domain: string;
  experience: string;
};

export const jobs: Job[] = [
  { id: "fe-1", title: "Frontend Engineer", company: "Acme Fintech", location: "Bengaluru", domain: "Web", experience: "2–4 years" },
  { id: "da-1", title: "Data Analyst", company: "Northwind Retail", location: "Hyderabad", domain: "Data", experience: "0–2 years" },
  { id: "qa-1", title: "QA Automation Engineer", company: "Globex Health", location: "Pune (hybrid)", domain: "Testing", experience: "3–5 years" },
  { id: "be-1", title: "Backend Developer (Java)", company: "Initech Cloud", location: "Chennai", domain: "Backend", experience: "1–3 years" },
  { id: "do-1", title: "DevOps Engineer", company: "Umbrella Logistics", location: "Noida", domain: "DevOps", experience: "2–5 years" },
  { id: "mb-1", title: "Android Developer", company: "Stark Payments", location: "Mumbai", domain: "Mobile", experience: "1–3 years" },
];
