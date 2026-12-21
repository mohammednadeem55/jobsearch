"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button, Card, TextField } from "@/components/ui";

type Mode = "signup" | "login";
type Errors = Partial<Record<"name" | "email" | "password", string>>;

const copy = {
  signup: { title: "Create your account", submit: "Sign up", switchText: "Already have an account?", switchLink: "Log in", switchHref: "/login" },
  login: { title: "Welcome back", submit: "Log in", switchText: "New to Jobsearch?", switchLink: "Sign up", switchHref: "/signup" },
} as const;

/**
 * Sign up / log in form. Accounts are mocked for now: a valid submit goes
 * straight to /home. Swap the submit handler for a real auth call later.
 */
export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const text = copy[mode];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Errors = {};
    if (mode === "signup" && !String(data.get("name") ?? "").trim()) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") ?? ""))) next.email = "Enter an email address like name@example.com.";
    if (String(data.get("password") ?? "").length < 8) next.password = "Use at least 8 characters.";
    setErrors(next);

    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      // Move focus to the first problem so keyboard and screen reader users find it (3.3.1).
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    router.push("/home");
  }

  return (
    <Card className="w-full max-w-md space-y-6 p-8">
      <h1 className="text-2xl font-semibold">{text.title}</h1>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {mode === "signup" && (
          <TextField label="Full name" name="name" autoComplete="name" error={errors.name} />
        )}
        <TextField label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <TextField
          label="Password"
          name="password"
          type="password"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          hint={mode === "signup" ? "At least 8 characters." : undefined}
          error={errors.password}
        />
        <Button type="submit" className="w-full">
          {text.submit}
        </Button>
      </form>
      <p className="text-sm text-ink-600">
        {text.switchText}{" "}
        <Link href={text.switchHref} className="font-medium text-brand-700 underline underline-offset-4">
          {text.switchLink}
        </Link>
      </p>
    </Card>
  );
}
