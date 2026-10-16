import type { MetadataRoute } from "next";
import { excursionHref, excursions, venues } from "@/lib/content";
import { SITE } from "@/lib/site";

const STATIC = [
  "/",
  "/retreat-venues",
  "/retreat-centers",
  "/excursions-activities",
  "/all-about-us",
  "/all-about-us/contact-us",
  "/all-about-us/testimonials",
  "/all-about-us/terms-and-conditions",
  "/all-about-us/travel-insurance",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...STATIC, ...venues.map((v) => `/${v.category}/${v.slug}`), ...excursions.map(excursionHref)].map((p) => ({ url: SITE.url + p }));
}
