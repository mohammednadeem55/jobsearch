import { Suspense } from "react";
import Link from "next/link";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";
import { MainNav } from "./MainNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-lg font-semibold text-ink-900"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-lg bg-brand-700 text-sm font-bold text-white"
          >
            J
          </span>
          {site.name}
        </Link>
        <Suspense>
          <MainNav />
        </Suspense>
      </Container>
    </header>
  );
}
