"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button, Card, TextField, toast } from "@/components/ui";
import { useProfile } from "@/data/hooks";
import { defaultProfile, profileStore, type Profile } from "@/data/profile";
import { usePending } from "@/lib/usePending";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6">
      <Card className="space-y-4 transition-shadow duration-200 focus-within:shadow-[var(--shadow-md)]">
        <h2 id={`${id}-title`} className="text-h3">
          {title}
        </h2>
        {children}
      </Card>
    </section>
  );
}

/**
 * Mock editable profile, saved in this browser. The form is keyed by the
 * stored value so it picks up the saved profile after hydration.
 */
export function ProfileForm() {
  const stored = useProfile();
  // Status lives here so it survives the form remounting after a save.
  const [status, setStatus] = useState("");
  return <Form key={JSON.stringify(stored)} initial={stored} status={status} setStatus={setStatus} />;
}

function Form({ initial, status, setStatus }: { initial: Profile; status: string; setStatus: (s: string) => void }) {
  const [profile, setProfile] = useState(initial);
  const [saving, run] = usePending(600);

  const field = (key: keyof Profile) => ({
    name: key,
    value: profile[key],
    onChange: (e: { currentTarget: { value: string } }) => {
      const value = e.currentTarget.value;
      setProfile((p) => ({ ...p, [key]: value }));
      setStatus("");
    },
  });

  function save(event: FormEvent) {
    event.preventDefault();
    run(() => {
      profileStore.write(profile);
      setStatus("Profile saved.");
      toast("Profile saved.");
    });
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <Section id="basics" title="Basic details">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Full name" autoComplete="name" {...field("name")} />
          <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
          <TextField label="Phone" type="tel" autoComplete="tel" {...field("phone")} />
          <TextField label="City" autoComplete="address-level2" {...field("city")} />
        </div>
      </Section>

      <Section id="experience" title="Work experience">
        <TextField
          label="Your experience"
          hint="One role per line: title, company, dates and what you achieved."
          multiline
          rows={4}
          {...field("experience")}
        />
      </Section>

      <Section id="skills" title="Skills">
        <TextField label="Skills" hint="Separate with commas, for example: React, SQL, Docker" {...field("skills")} />
      </Section>

      <Section id="resume" title="Current resume">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="resume-file" className="text-small font-medium text-ink-900">
            Upload your resume (PDF or Word)
          </label>
          <p id="resume-hint" className="text-small text-ink-600">
            Demo mode: only the file name is kept. The file never leaves your computer.
          </p>
          <input
            id="resume-file"
            type="file"
            accept=".pdf,.doc,.docx"
            aria-describedby="resume-hint"
            onChange={(e) => {
              const name = e.currentTarget.files?.[0]?.name ?? "";
              setProfile((p) => ({ ...p, resumeFile: name }));
              setStatus("");
            }}
            className="block w-full text-small text-ink-900 file:mr-3 file:min-h-11 file:rounded-[var(--radius-control)] file:border file:border-border-strong file:bg-white file:px-4 file:font-medium file:text-ink-900 hover:file:bg-brand-50"
          />
          {profile.resumeFile && (
            <p className="text-small text-ink-900">
              Current file: <span className="font-medium">{profile.resumeFile}</span>
            </p>
          )}
        </div>
      </Section>

      <Section id="preferences" title="Preferred roles and locations">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Roles" hint="For example: Frontend Engineer, Full-stack Developer" {...field("roles")} />
          <TextField label="Locations" hint="For example: Bengaluru, Remote" {...field("locations")} />
        </div>
      </Section>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" loading={saving}>{saving ? "Saving…" : "Save profile"}</Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setProfile(defaultProfile);
            profileStore.write(defaultProfile);
            setStatus("Profile reset to the demo data.");
            toast("Profile reset to the demo data.");
          }}
        >
          Reset demo data
        </Button>
        <p className="text-small font-medium text-success-700">
          {status}
        </p>
      </div>
    </form>
  );
}
