import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppPage } from "@/components/app";
import { PrepareContent } from "@/components/prepare/PrepareContent";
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
      <PrepareContent slug={feature.slug} />
    </AppPage>
  );
}
