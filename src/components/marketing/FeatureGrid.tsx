import { Card } from "@/components/ui";

export type Feature = { title: string; body: string; icon: string };

export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f) => (
        <li key={f.title}>
          <Card className="h-full space-y-3">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-lg bg-brand-50 text-xl"
            >
              {f.icon}
            </span>
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="text-ink-600">{f.body}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
