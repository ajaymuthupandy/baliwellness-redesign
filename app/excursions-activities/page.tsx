import type { Metadata } from "next";
import Image from "next/image";
import HeroSlider from "@/components/HeroSlider";
import Section, { SectionTitle } from "@/components/Section";
import CardGrid from "@/components/CardGrid";
import { TestimonialGrid } from "@/components/Testimonials";
import { Editorial, FeatureList } from "@/components/TextBlocks";
import { Parallax, Reveal, WordReveal } from "@/components/motion";
import { EXCURSIONS_MORE, EXCURSIONS_PAGE as E, EXCURSION_TESTIMONIALS } from "@/lib/copy";
import { listings } from "@/lib/content";
import { AdventureConnect } from "@/components/connect/variants";

export const metadata: Metadata = {
  title: "Excursions and Activities for Retreats in Bali",
  description: "Popular sights in Bali blended with healing and spiritual rituals for Wellness & Yoga Retreats.",
};

// The trekking card has no page or photo on the original site; give it a fitting rice-field image.
const FALLBACK = "/images/excursions/IMG_7316-2000hero.jpg";

export default function ExcursionsPage() {
  const cards = listings.excursions[0].cards.map((c) => ({ ...c, img: c.img ?? FALLBACK }));

  return (
    <>
      <HeroSlider slides={E.slides} />

      <Editorial
        title="Travel deeper than the sights"
        paragraphs={EXCURSIONS_MORE.intro}
        aside={
          <ul className="flex flex-wrap gap-2">
            {E.also.map((a) => (
              <li key={a} className="rounded-full bg-gold-soft px-3 py-1.5 text-sm font-semibold text-ink-soft">
                {a}
              </li>
            ))}
          </ul>
        }
      />

      <div className="relative isolate flex min-h-[60svh] items-center justify-center overflow-hidden">
        <Parallax className="absolute inset-0 -z-10" amount={0.2}>
          <Image src={E.quoteImage} alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 -z-10 bg-dusk/50" />
        <WordReveal as="p" text="“To Travel is to Live…”" className="px-6 text-center font-display text-7xl font-bold text-white drop-shadow md:text-9xl" />
      </div>

      {E.groups.map((g, i) => (
        <Section key={g.title} tone={i % 2 ? "mist" : "white"}>
          <div className="mb-8 grid gap-4 md:mb-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
            <div>
              <SectionTitle title={g.title} className="!mb-0" />
            </div>
            <Reveal as="p" delay={0.15} className="lead-text text-ink-soft">
              {EXCURSIONS_MORE.groupLeads[i]}
            </Reveal>
          </div>
          <CardGrid cards={cards.slice(g.range[0], g.range[1])} />
        </Section>
      ))}


      <FeatureList title="Before you go" items={EXCURSIONS_MORE.goodToKnow} cols={2} tone="ink" />

      <Section tone="gold">
        <SectionTitle title="Testimonials" lead="What retreat groups say about our excursions" />
        <TestimonialGrid items={EXCURSION_TESTIMONIALS} />
      </Section>

      <AdventureConnect
        image="/images/excursions/IMG_6101-BACKGROUND-WEB.jpg"
        strip={["/images/excursions/IMG_7200-BACKGROUND-Excursion-Main-Page.jpg", "/images/excursions/DSC_5772-hero.jpg", "/images/excursions/IMG_7316-2000hero.jpg"]}
      />
    </>
  );
}
