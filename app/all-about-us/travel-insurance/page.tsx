import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section, { SectionTitle } from "@/components/Section";
import Button from "@/components/Button";
import { FeatureList, Statement } from "@/components/TextBlocks";
import { Reveal, Stagger, StaggerItem, WordReveal } from "@/components/motion";
import { INSURANCE, INSURANCE_MORE } from "@/lib/copy";
import { CareConnect } from "@/components/connect/variants";

export const metadata: Metadata = {
  title: "Travel Insurance",
  description: "While traveling, things can happen: canceled flights, family emergencies, last minute cancellations or accidents. We highly recommend Travel Insurance.",
};

export default function InsurancePage() {
  return (
    <>
      <PageHero title="Travel Insurance" subtitle={INSURANCE.lead} image={INSURANCE.hero} images={["/images/home/DSCF3377hero.jpg", "/images/excursions/IMG_7316-2000hero.jpg"]} />

      <section className="grid lg:grid-cols-2">
        <div className="bg-gold-soft px-4 py-10 sm:px-8 lg:px-14 lg:py-14">
          <WordReveal text="Things can happen" className="font-display text-6xl font-bold md:text-7xl" />
          <Stagger as="ul" className="mt-6 grid gap-2 sm:grid-cols-2">
            {INSURANCE.points.map((p) => (
              <StaggerItem key={p} as="li" className="bg-white px-4 py-3.5 font-semibold text-ink-soft sm:last:odd:col-span-2">
                {p}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:px-14 lg:py-14">
          <WordReveal text="Be covered, be calm" className="font-display text-6xl font-bold md:text-7xl" />
          <Reveal as="p" delay={0.1} className="mt-4 body-text text-ink-soft">
            {INSURANCE.advice}
          </Reveal>
          <Reveal delay={0.2}>
            <Button href="https://www.worldnomads.com/" external className="mt-6">
              Visit World Nomads
            </Button>
          </Reveal>
        </div>
      </section>

      <FeatureList title="What to look for" items={INSURANCE_MORE.checklist} tone="ink" />

      <Statement text={INSURANCE_MORE.leaders} />

      <Section tone="mist">
        <SectionTitle title="Real stories" lead="Travelers who were glad they were covered" />
        <Stagger className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {INSURANCE.stories.map((src, i) => (
            <StaggerItem key={src} className="relative aspect-[768/307] overflow-hidden bg-white">
              <Image src={src} alt={`Traveler story ${i + 1}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CareConnect image={INSURANCE.hero} note={INSURANCE_MORE.leaders} points={INSURANCE.points.slice(0, 4)} />
    </>
  );
}
