import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * White surface with a hairline border and soft two-layer shadow.
 * Pass `interactive` when the whole card is a link target: it lifts on hover.
 */
export function Card({ className, interactive, ...props }: ComponentProps<"div"> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-[var(--shadow-sm)]",
        interactive &&
          "transition-[border-color,box-shadow,transform] duration-200 ease-[var(--ease-out)] hover:border-brand-200 hover:shadow-[var(--shadow-md)] motion-safe:hover:-translate-y-0.5",
        className,
      )}
      {...props}
    />
  );
}
