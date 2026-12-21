import { cn } from "@/lib/cn";

/**
 * A small circular spinner. Decorative by default: pair it with visible text
 * ("Saving…") or pass a label so screen readers hear what is happening.
 */
export function Spinner({ className, label }: { className?: string; label?: string }) {
  return (
    <span role={label ? "status" : undefined} className="inline-flex">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={cn("size-4 animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite]", className)}>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
