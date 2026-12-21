import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Spinner } from "./Spinner";

type Variant = "primary" | "secondary" | "ghost" | "destructive" | "inverse";
type Size = "sm" | "md" | "lg" | "icon" | "icon-sm";

// Calm by design: colour changes on hover, a slight settle on press (off under reduced motion).
const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-[var(--radius-control)] font-semibold select-none whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-[var(--ease-out)] motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-disabled:opacity-50 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-brand-700 text-white shadow-[var(--shadow-xs)] hover:bg-brand-800 active:bg-brand-900",
  secondary: "border border-border-mid bg-white text-ink-900 shadow-[var(--shadow-xs)] hover:border-ink-400 hover:bg-canvas active:bg-subtle",
  ghost: "text-ink-700 hover:bg-subtle hover:text-ink-900 active:bg-border",
  destructive: "bg-danger-700 text-white shadow-[var(--shadow-xs)] hover:bg-[#991b1b] active:bg-[#7f1d1d]",
  /** For use on brand-coloured backgrounds. */
  inverse: "bg-white text-brand-800 shadow-[var(--shadow-xs)] hover:bg-brand-50",
};

// Controls are 40–44 px tall (well above the 24 px target minimum, WCAG 2.5.8).
const sizes: Record<Size, string> = {
  sm: "min-h-9 px-3 text-small",
  md: "min-h-10 px-4 text-small",
  lg: "min-h-11 px-5 text-body",
  /** Icon-only: always pass aria-label. */
  icon: "size-10",
  "icon-sm": "size-9",
};

type Common = { variant?: Variant; size?: Size };

export function buttonClasses({ variant = "primary", size = "md", className }: Common & { className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

/**
 * `loading` shows a spinner in place of the icon, marks the button busy and
 * blocks repeat clicks. Pair it with a present-tense label ("Saving…").
 */
export function Button({
  variant,
  size,
  className,
  type = "button",
  loading,
  disabled,
  children,
  ...props
}: Common & ComponentProps<"button"> & { loading?: boolean }) {
  return (
    <button
      type={type}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={buttonClasses({ variant, size, className: cn(loading && "disabled:opacity-80 [&>svg:not(.animate-spin)]:hidden", className) })}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

/** A link that looks like a button. Use for navigation, not actions. */
export function ButtonLink({ variant, size, className, ...props }: Common & ComponentProps<typeof Link>) {
  return <Link className={buttonClasses({ variant, size, className })} {...props} />;
}
