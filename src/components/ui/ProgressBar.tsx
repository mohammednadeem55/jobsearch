import { cn } from "@/lib/cn";

/** Accessible progress bar with an optional visible percentage. */
export function ProgressBar({ value, label, showValue = true, className }: { value: number; label: string; showValue?: boolean; className?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"
      >
        <div className="h-full rounded-full bg-brand-700 transition-[width] duration-300 ease-[var(--ease-out)]" style={{ width: `${pct}%` }} />
      </div>
      {showValue && <span className="text-small font-semibold tabular-nums text-ink-900">{pct}%</span>}
    </div>
  );
}
