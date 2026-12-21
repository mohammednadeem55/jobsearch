/** Circular progress with the percentage in the middle. Exposed as a progressbar. */
export function ProgressRing({ value, label, size = 64 }: { value: number; label: string; size?: number }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const r = 15.5;
  const c = 2 * Math.PI * r;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className="relative grid shrink-0 place-items-center"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="18" cy="18" r={r} fill="none" strokeWidth="3.5" className="stroke-brand-100" />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
          className="stroke-brand-700 transition-[stroke-dashoffset] duration-500 ease-[var(--ease-out)]"
        />
      </svg>
      <span className="text-sm font-semibold tabular-nums text-navy-900">{pct}%</span>
    </div>
  );
}
