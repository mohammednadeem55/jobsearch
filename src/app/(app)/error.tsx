"use client";

import { useEffect } from "react";
import { Button, ButtonLink, Icon } from "@/components/ui";

/** Shown inside the app shell when a page fails to render. The sidebar stays usable. */
export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" tabIndex={-1} className="scroll-area grid min-h-0 flex-1 place-items-center overflow-y-auto px-4 py-10 focus:outline-none">
      <div role="alert" className="max-w-md text-center animate-enter">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-danger-50 text-danger-700">
          <Icon name="alert" className="size-5" />
        </span>
        <h1 className="mt-5 text-h2">Something went wrong</h1>
        <p className="mt-2 text-ink-600">This page didn&apos;t load. Your saved progress is safe. Try again, or go back home.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button onClick={reset}>
            <Icon name="refresh" className="size-4" />
            Try again
          </Button>
          <ButtonLink href="/home" variant="secondary">
            Go home
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
