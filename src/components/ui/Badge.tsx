import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type Tone = "neutral" | "brand" | "success" | "warning" | "danger" | "accent";

const tones: Record<Tone, string> = {
  neutral: "bg-canvas text-ink-700 ring-border",
  brand: "bg-brand-50 text-brand-800 ring-brand-100",
  success: "bg-success-50 text-success-700 ring-success-700/15",
  warning: "bg-warning-50 text-warning-700 ring-warning-700/15",
  danger: "bg-danger-50 text-danger-700 ring-danger-700/15",
  accent: "bg-accent-50 text-accent-700 ring-accent-700/15",
};

const dots: Record<Tone, string> = {
  neutral: "bg-ink-400",
  brand: "bg-brand-700",
  success: "bg-success-500",
  warning: "bg-warning-500",
  danger: "bg-danger-500",
  accent: "bg-accent-500",
};

/** A tag: tinted background, darker text (4.5:1+). */
export function Badge({ tone = "neutral", className, ...props }: { tone?: Tone } & ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-xs font-medium ring-1 ring-inset",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

/** Status pill: a coloured dot plus text, so colour is never the only signal. */
export function StatusPill({ tone = "neutral", children, className }: { tone?: Tone; children: React.ReactNode; className?: string }) {
  return (
    <Badge tone={tone} className={cn("rounded-full pl-2 pr-2.5", className)}>
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dots[tone])} />
      {children}
    </Badge>
  );
}
