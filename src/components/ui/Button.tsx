import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "md" | "lg";

// Hover lifts by 1px with a soft shadow; press settles to 0.98. Both are
// switched off under prefers-reduced-motion (motion-safe:).
const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-medium select-none transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[var(--ease-out)] motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 aria-disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-700 text-white shadow-[var(--shadow-sm)] hover:bg-brand-800 hover:shadow-[var(--shadow-md)]",
  secondary:
    "border border-brand-700/70 bg-white text-brand-700 shadow-[var(--shadow-xs)] hover:border-brand-700 hover:bg-brand-50 hover:shadow-[var(--shadow-sm)]",
  ghost: "text-brand-700 hover:bg-brand-50 motion-safe:hover:translate-y-0",
  /** For use on brand-coloured backgrounds. */
  inverse: "bg-white text-brand-800 shadow-[var(--shadow-sm)] hover:bg-brand-50 hover:shadow-[var(--shadow-md)]",
};

// Both sizes clear the 24x24 px minimum target size (WCAG 2.5.8); md is 44px tall.
const sizes: Record<Size, string> = {
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-6 text-base",
};

type Common = { variant?: Variant; size?: Size };

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Common & { className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: Common & ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    />
  );
}

/** A link that looks like a button. Use for navigation, not actions. */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props} />
  );
}
