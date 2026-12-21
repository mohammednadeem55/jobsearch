import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A keyboard key, e.g. <Kbd>⌘</Kbd><Kbd>K</Kbd>. */
export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded border border-border-mid bg-white px-1 text-[0.6875rem] font-semibold leading-none text-ink-600 shadow-[0_1px_0_var(--color-border-mid)]",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
