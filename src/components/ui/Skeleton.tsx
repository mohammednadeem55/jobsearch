import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Shimmering placeholder for simulated loading. Hidden from screen readers. */
export function Skeleton({ className, style }: { className?: string; style?: CSSProperties }) {
  return <span aria-hidden="true" style={style} className={cn("skeleton block h-4", className)} />;
}
