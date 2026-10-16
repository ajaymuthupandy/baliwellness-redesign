import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExcursionDetail from "@/components/ExcursionDetail";
import { excursions, getExcursion } from "@/lib/content";

// The water purification page lives at the site root on the original site.
const ROOT_SLUG = "the-balinese-water-purification-ceremony";

export const dynamicParams = false;
export const generateStaticParams = () => excursions.filter((e) => e.slug !== ROOT_SLUG).map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = getExcursion((await params).slug);
  return e ? { title: e.metaTitle, description: e.description, openGraph: { images: e.hero ? [e.hero] : [] } } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const e = getExcursion((await params).slug);
  if (!e || e.slug === ROOT_SLUG) notFound();
  return <ExcursionDetail excursion={e} />;
}
