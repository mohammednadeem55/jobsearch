import { Icon, type IconName } from "@/components/ui";

export type Feature = { title: string; body: string; icon: IconName };

/** Features as a quiet grid separated by hairlines, not a wall of cards. */
export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f) => (
        <li key={f.title} className="space-y-3 bg-white p-6">
          <span className="grid size-10 place-items-center rounded-lg border border-border text-ink-700">
            <Icon name={f.icon} className="size-5" />
          </span>
          <h3 className="text-h3">{f.title}</h3>
          <p className="text-ink-600">{f.body}</p>
        </li>
      ))}
    </ul>
  );
}
