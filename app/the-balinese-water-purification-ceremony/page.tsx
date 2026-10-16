import type { Metadata } from "next";
import ExcursionDetail from "@/components/ExcursionDetail";
import { getExcursion } from "@/lib/content";

const excursion = getExcursion("the-balinese-water-purification-ceremony")!;

export const metadata: Metadata = {
  title: excursion.metaTitle,
  description: excursion.description,
  openGraph: { images: excursion.hero ? [excursion.hero] : [] },
};

export default function Page() {
  return <ExcursionDetail excursion={excursion} />;
}
