import venuesJson from "@/content/venues.json";
import excursionsJson from "@/content/excursions.json";
import listingsJson from "@/content/listings.json";
import pageImagesJson from "@/content/page-images.json";

export type Venue = {
  slug: string;
  category: "retreat-venues" | "retreat-centers";
  title: string;
  metaTitle: string;
  description: string;
  hero: string | null;
  facts: { heading: string; items: string[] }[];
  intro: string[];
  features: { title: string; body: string[] }[];
  gallery: string[];
  price: string | null;
  includes: string[];
  contactImage: string | null;
  prev: string | null;
  next: string | null;
};

export type Excursion = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  hero: string | null;
  introImage: string | null;
  intro: string[];
  sections: { title: string; body: string[]; img: string | null }[];
  gallery: string[];
  prev: string | null;
  next: string | null;
};

export type Card = { title: string; href: string | null; img: string | null };

export const venues = venuesJson as Venue[];
export const excursions = excursionsJson as Excursion[];
export const pageImages = pageImagesJson as unknown as Record<string, string[][]>;

const normalize = (cards: { title: string; href: string | null; img: string | null }[]): Card[] =>
  cards.map((c) => ({
    ...c,
    // Strip trailing slashes and drop placeholder links so cards can show "Coming soon".
    href: !c.href || c.href.startsWith("/coming-soon") ? null : c.href.replace(/\/$/, ""),
  }));

export const listings = Object.fromEntries(
  Object.entries(listingsJson).map(([k, groups]) => [k, groups.map((g) => ({ heading: g.heading, cards: normalize(g.cards) }))]),
) as Record<keyof typeof listingsJson, { heading: string; cards: Card[] }[]>;

export const getVenue = (category: Venue["category"], slug: string) =>
  venues.find((v) => v.category === category && v.slug === slug);

export const excursionHref = (e: Excursion) =>
  e.slug === "the-balinese-water-purification-ceremony" ? `/${e.slug}` : `/excursions-activities/${e.slug}`;

export const getExcursion = (slug: string) => excursions.find((e) => e.slug === slug);

/** Short excerpt: first sentence(s) up to roughly `max` characters. */
export function excerpt(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  return stop > 60 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

/** Map the scraped prev/next hrefs to local routes. */
export const localRoute = (href: string | null) => (href ? href.replace(/\/$/, "") : null);
