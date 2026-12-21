"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, Card, TextField } from "@/components/ui";
import { demoUser, setSession } from "@/lib/session";

type Mode = "signup" | "login";

const copy = {
  signup: { title: "Create your account", submit: "Sign up", switchText: "Already have an account?", switchLink: "Log in", switchHref: "/login" },
  login: { title: "Welcome back", submit: "Log in", switchText: "New to Jobsearch?", switchLink: "Sign up", switchHref: "/signup" },
} as const;

/** priya.k@test.dev -> "Priya K": split the local part on dots, underscores, hyphens and digits. */
function nameFromEmail(email: string) {
  const words = (email.split("@")[0] ?? "").split(/[._\-\d]+/).filter(Boolean);
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
}

/**
 * Sign up / log in form. Accounts are fully mocked: any input (even empty)
 * signs in, stores a mock session and goes to /home. Swap for real auth later.
 */
export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const text = copy[mode];

  // Which button started signing in, so only that one shows a spinner.
  const [busy, setBusy] = useState<"form" | "demo" | null>(null);

  function signIn(name: string, email: string, via: "form" | "demo") {
    setBusy(via);
    setSession({ name, email });
    router.push("/home");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const name = String(data.get("name") ?? "").trim() || nameFromEmail(email) || demoUser.name;
    signIn(name, email || demoUser.email, "form");
  }

  return (
    <Card className="w-full max-w-md space-y-6 p-6 shadow-[var(--shadow-sm)] sm:p-8">
      <h1 className="text-h2">{text.title}</h1>
      <p className="flex items-start gap-2 rounded-[var(--radius-control)] border border-border bg-canvas px-3.5 py-3 text-small text-ink-700">
        Demo mode: any details work and nothing is saved.
      </p>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {mode === "signup" && <TextField label="Full name" name="name" autoComplete="name" />}
        <TextField label="Email" name="email" type="email" autoComplete="email" />
        <TextField
          label="Password"
          name="password"
          type="password"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
        />
        <Button type="submit" className="w-full" loading={busy === "form"} disabled={busy !== null}>
          {busy === "form" ? (mode === "signup" ? "Creating account…" : "Logging in…") : text.submit}
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="w-full"
          loading={busy === "demo"}
          disabled={busy !== null}
          onClick={() => signIn(demoUser.name, demoUser.email, "demo")}
        >
          {busy === "demo" ? "Opening demo…" : "Continue with demo account"}
        </Button>
      </form>
      <p className="text-small text-ink-600">
        {text.switchText}{" "}
        <Link href={text.switchHref} className="font-semibold text-brand-700 hover:underline">
          {text.switchLink}
        </Link>
      </p>
    </Card>
  );
}
