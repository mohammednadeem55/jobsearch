import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppPage } from "@/components/app";
import { ButtonLink, Card } from "@/components/ui";
import { features, getFeature } from "@/lib/features";

// Every slug is prerendered by generateStaticParams, so blocking on params is fine.
export const instant = false;

export function generateStaticParams() {
  return features.map((f) => ({ feature: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/prepare/[feature]">): Promise<Metadata> {
  const { feature } = await params;
  return { title: getFeature(feature)?.label ?? "Prepare" };
}

export default async function FeaturePage({ params }: PageProps<"/prepare/[feature]">) {
  const { feature: slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();

  return (
    <AppPage title={feature.label} description={feature.summary}>
      <Card className="space-y-4">
        <h2 className="text-lg font-semibold">Start in the chat</h2>
        <p className="text-ink-600">
          Everything works through the assistant. Try asking:
        </p>
        <blockquote className="rounded-[var(--radius-control)] border-l-4 border-brand-700 bg-brand-50 px-4 py-3 text-ink-900">
          {feature.starter}
        </blockquote>
        <ButtonLink href={`/home?prompt=${encodeURIComponent(feature.starter)}`}>
          Ask the assistant
        </ButtonLink>
      </Card>
      <p className="text-sm text-ink-600">
        This page is a placeholder. The full {feature.label.toLowerCase()} experience is coming soon.
      </p>
    </AppPage>
  );
}
