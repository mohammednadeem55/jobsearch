import Link from "next/link";
import { site } from "@/lib/site";

/** The "J" mark, also used as the favicon (src/app/icon.svg). */
export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" className="fill-brand-700" />
      <path d="M18.5 8v10.5a4.5 4.5 0 0 1-8.6 1.9" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-10 items-center gap-2.5 rounded-[var(--radius-control)] text-[1.0625rem] font-bold tracking-[-0.01em] text-ink-900">
      <LogoMark />
      {site.name}
    </Link>
  );
}
