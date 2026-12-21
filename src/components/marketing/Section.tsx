import type { ReactNode } from "react";
import { Container } from "@/components/ui";

/** A landing page section with an anchor id and a labelled h2. */
export function Section({
  id,
  title,
  intro,
  eyebrow,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-16 border-t border-border py-16 sm:py-24"
    >
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          {eyebrow && <p className="caption text-brand-700">{eyebrow}</p>}
          <h2 id={`${id}-heading`} className="text-h1">
            {title}
          </h2>
          {intro && <p className="text-lead text-ink-600">{intro}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}
