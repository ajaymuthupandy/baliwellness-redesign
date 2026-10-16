import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section, { SectionTitle } from "@/components/Section";
import Button from "@/components/Button";
import CardGrid from "@/components/CardGrid";
import SettingTiles from "@/components/SettingTiles";
import { Editorial, Statement } from "@/components/TextBlocks";
import { Parallax, Reveal, Stagger, StaggerItem, WordReveal } from "@/components/motion";
import { listings } from "@/lib/content";
import { CENTERS_MORE } from "@/lib/copy";
import { SettingsConnect } from "@/components/connect/interactive";

export const metadata: Metadata = {
  title: "Retreat Centers & Venues",
  description: "Visit our fine selection of venues where to host retreats: peaceful mountain settings, near the sea, or a breath of luxury.",
};

const GROUPS = [
  { id: "PeacefullSettings", title: "Peaceful Settings", lead: "Tucked away in the mountains and rice fields", banner: "/images/retreat-centers/IMG_5139b-web-site-retreat-venues-home.jpg" },
  { id: "Neartothesea", title: "Near the Sea", lead: "Bordering Bali’s coastal waters", banner: "/images/retreat-centers/IMG_6999-web-site-retreat-venue-home.jpg" },
  { id: "breathofluxury", title: "A Breath of Luxury", lead: "Boutique villas for the most discerning traveler", banner: "/images/retreat-centers/DSCF0031-web-site-retreat-venues-home.jpg" },
];

export default function RetreatCentersPage() {
  return (
    <>
      <PageHero
        title="Still want to explore more retreat centers?"
        subtitle="Venues from every corner of Bali — mountains, coastline and boutique luxury."
        image="/images/retreat-centers/IMG_6220-werb-site-HERO.jpg"
        images={["/images/retreat-centers/IMG_5139b-web-site-retreat-venues-home.jpg", "/images/retreat-centers/IMG_6999-web-site-retreat-venue-home.jpg", "/images/retreat-centers/DSCF0031-web-site-retreat-venues-home.jpg", "/images/retreat-centers/IMG_5659bb-BACKGROUND.jpg"]}
      />

      <Editorial title="Every corner of the island" paragraphs={CENTERS_MORE.intro} />
      <SettingTiles />

      {GROUPS.map((g, i) => {
        const group = listings.retreatCenters[i];
        const more = CENTERS_MORE.groups[i];
        return (
          <div key={g.id} id={g.id} className="scroll-mt-[var(--header-h)]">
            {/* Chapter opener: full-bleed parallax banner with a big index number. */}
            <div className="relative isolate flex h-[48svh] min-h-[320px] items-end overflow-hidden text-white">
              <Parallax className="absolute inset-0 -z-10" amount={0.18}>
                <Image src={g.banner} alt="" fill sizes="100vw" className="object-cover" />
              </Parallax>
              <div className="overlay-dark absolute inset-0 -z-10" />
              <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-4 pb-10 sm:px-6 md:pb-14">
                <div>
                  <WordReveal text={g.title} className="font-display text-7xl font-bold drop-shadow md:text-9xl" />
                  <Reveal as="p" delay={0.2} className="text-lg text-white/90 md:text-xl">
                    {g.lead}
                  </Reveal>
                </div>
              </div>
            </div>

            <section className={i % 2 ? "bg-mist" : "bg-white"}>
              <div className="mx-auto grid max-w-7xl gap-8 px-4 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
                <Reveal as="p" className="text-xl leading-relaxed text-ink-soft md:text-2xl md:leading-relaxed">
                  {more.text}
                </Reveal>
                <div className="border-l-2 border-gold pl-6 lg:self-center">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">Best for</p>
                  <Stagger as="ul" className="divide-y divide-ink/10">
                    {more.best.map((b) => (
                      <StaggerItem key={b} as="li" className="py-3 font-display text-3xl font-bold text-dusk md:text-4xl">
                        {b}
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              </div>
              <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
                <CardGrid cards={group.cards} />
              </div>
            </section>
          </div>
        );
      })}

      <Statement
        tone="ink"
        text="Tell us how your group likes to practice, eat and rest — and we’ll suggest the corner of Bali that fits. We have stayed in every one of these places."
      />

      <Section tone="gold" compact>
        <SectionTitle
          title="Prefer to stay close to Ubud?"
          className="!mb-0"
          action={<Button href="/retreat-venues#inandaroundubud">Take me back to Ubud</Button>}
        />
      </Section>
      <SettingsConnect
        settings={[
          { id: "peaceful", title: "Peaceful Settings", lead: "Mountains and rice fields", image: "/images/retreat-centers/IMG_6220-werb-site-HERO.jpg" },
          { id: "sea", title: "Near the Sea", lead: "Bali’s coastal waters", image: "/images/retreat-centers/IMG_6999-web-site-retreat-venue-home.jpg" },
          { id: "luxury", title: "A Breath of Luxury", lead: "Boutique villas", image: "/images/retreat-centers/DSCF0031-web-site-retreat-venues-home.jpg" },
        ]}
      />
    </>
  );
}
