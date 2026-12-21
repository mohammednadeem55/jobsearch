import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Tone = "brand" | "neutral";

const tones: Record<Tone, string> = {
  brand: "bg-brand-50 text-brand-800 ring-brand-200",
  neutral: "bg-surface-muted text-ink-700 ring-border",
};

export function Badge({
  tone = "brand",
  className,
  ...props
}: { tone?: Tone } & ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
