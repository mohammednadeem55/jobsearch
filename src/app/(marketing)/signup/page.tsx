import type { Metadata } from "next";
import { AuthForm } from "@/components/auth";

export const metadata: Metadata = { title: "Sign up" };

export default function Page() {
  return (
    <div className="grid place-items-center bg-surface-muted px-4 py-16">
      <AuthForm mode="signup" />
    </div>
  );
}
