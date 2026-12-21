/** Mock profile, editable on /profile and kept in this browser. */
import { createLocalStore } from "@/lib/localStore";

export type Profile = {
  name: string;
  email: string;
  phone: string;
  city: string;
  experience: string;
  skills: string; // comma separated
  resumeFile: string; // file name only; the file itself is never uploaded
  roles: string; // preferred roles, comma separated
  locations: string; // preferred locations, comma separated
};

export const defaultProfile: Profile = {
  name: "Demo User",
  email: "demo@jobsearch.app",
  phone: "+91 98765 43210",
  city: "Bengaluru",
  experience:
    "Frontend Developer, PixelCraft Studio (2023–present): built React dashboards for 3 SaaS clients and cut page load times by 30%.\nIntern, BrightApps (2022–2023): built UI components and wrote tests.",
  skills: "",
  resumeFile: "",
  roles: "",
  locations: "",
};

export const profileStore = createLocalStore<Profile>("jobsearch.profile", defaultProfile, (v) => ({
  ...defaultProfile,
  ...(typeof v === "object" && v ? (v as Partial<Profile>) : {}),
}));

export const readProfile = profileStore.read;

export type ProfileTask = { id: string; label: string; done: boolean; href: string };

export function profileTasksFor(p: Profile): ProfileTask[] {
  const filled = (s: string) => s.trim().length > 0;
  return [
    { id: "basics", label: "Basic details", done: filled(p.name) && filled(p.email), href: "/profile#basics" },
    { id: "experience", label: "Work experience", done: filled(p.experience), href: "/profile#experience" },
    { id: "skills", label: "Skills", done: filled(p.skills), href: "/profile#skills" },
    { id: "resume", label: "Upload your current resume", done: filled(p.resumeFile), href: "/profile#resume" },
    { id: "preferences", label: "Preferred roles and locations", done: filled(p.roles) && filled(p.locations), href: "/profile#preferences" },
  ];
}
