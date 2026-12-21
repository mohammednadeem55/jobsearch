import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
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
  );
}
