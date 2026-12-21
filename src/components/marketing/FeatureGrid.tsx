import { Card, Icon, type IconName } from "@/components/ui";

export type Feature = { title: string; body: string; icon: IconName };

export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f) => (
        <li key={f.title}>
          <Card interactive className="group h-full space-y-3">
            <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100 transition-colors duration-200 group-hover:bg-brand-700 group-hover:text-white">
              <Icon name={f.icon} />
            </span>
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="text-ink-600">{f.body}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
