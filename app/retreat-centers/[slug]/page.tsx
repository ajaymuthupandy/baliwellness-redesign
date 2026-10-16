import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VenueDetail from "@/components/VenueDetail";
import { getVenue, venues } from "@/lib/content";

const CATEGORY = "retreat-centers";

export const dynamicParams = false;
export const generateStaticParams = () => venues.filter((v) => v.category === CATEGORY).map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = getVenue(CATEGORY, (await params).slug);
  return v ? { title: v.metaTitle, description: v.description, openGraph: { images: v.hero ? [v.hero] : [] } } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const v = getVenue(CATEGORY, (await params).slug);
  if (!v) notFound();
  return <VenueDetail venue={v} />;
}
