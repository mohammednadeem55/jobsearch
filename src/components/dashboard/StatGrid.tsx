import { stats } from "@/data/dashboard";

export function StatGrid() {
  return (
    <dl className="grid grid-cols-2 gap-3">
      {stats.map((s) => (
        <div key={s.id} className="flex flex-col rounded-[var(--radius-card)] border border-border bg-white p-3">
          <dt className="order-2 text-sm font-medium text-ink-900">{s.label}</dt>
          <dd className="order-1 text-2xl font-semibold text-brand-700">{s.value}</dd>
          <dd className="order-3 text-xs text-ink-600">{s.hint}</dd>
        </div>
      ))}
    </dl>
  );
}
