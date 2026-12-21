import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * White surface with a hairline border. Pass `interactive` when the whole
 * card is a link target: the border darkens and a soft shadow appears on hover.
 */
export function Card({ className, interactive, ...props }: ComponentProps<"div"> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-border bg-surface p-5 sm:p-6",
        interactive &&
          "transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)] hover:border-border-mid hover:shadow-[var(--shadow-md)]",
        className,
      )}
      {...props}
    />
  );
}
