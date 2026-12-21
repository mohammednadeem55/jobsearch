import { cn } from "@/lib/cn";

/** Initials in a circle. Decorative: the name is always shown or announced next to it. */
export function Avatar({ initials, className }: { initials: string; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid size-8 shrink-0 place-items-center rounded-full bg-subtle text-xs font-bold text-ink-700 ring-1 ring-border", className)}>
      {initials}
    </span>
  );
}
