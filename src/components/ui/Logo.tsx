import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-2.5 rounded-[var(--radius-control)] text-lg font-semibold tracking-tight text-navy-900"
    >
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-[10px] bg-gradient-to-br from-brand-600 to-navy-800 text-sm font-bold text-white shadow-[var(--shadow-sm)] transition-transform duration-200 motion-safe:group-hover:-rotate-6"
      >
        J
      </span>
      {site.name}
    </Link>
  );
}
