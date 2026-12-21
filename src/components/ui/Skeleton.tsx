import { cn } from "@/lib/cn";

/** Shimmering placeholder for simulated loading. Hidden from screen readers. */
export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("skeleton block h-4", className)} />;
}
