import type { ReactNode } from "react";
import { Container } from "@/components/ui";
import { cn } from "@/lib/cn";

/** A landing page section with an anchor id and a labelled h2. */
export function Section({
  id,
  title,
  intro,
  muted,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("py-16 sm:py-20", muted && "bg-surface-muted")}
    >
      <Container className="space-y-8">
        <div className="max-w-2xl space-y-3">
          <h2 id={`${id}-heading`} className="text-3xl font-semibold tracking-tight">
            {title}
          </h2>
          {intro && <p className="text-lg text-ink-600">{intro}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}
