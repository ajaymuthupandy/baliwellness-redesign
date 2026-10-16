import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section, { SectionTitle } from "@/components/Section";
import Button from "@/components/Button";
import CardGrid from "@/components/CardGrid";
import SettingTiles from "@/components/SettingTiles";
import Faq from "@/components/Faq";
import { Editorial, FeatureList } from "@/components/TextBlocks";
import { Counter, Parallax, Reveal, Stagger, StaggerItem, WordReveal } from "@/components/motion";
import { listings } from "@/lib/content";
import { GENERAL_FAQ, PACKAGE_INCLUDES, VENUES_MORE } from "@/lib/copy";
import { CONTACT_HREF } from "@/lib/site";
import { PanoramaConnect } from "@/components/connect/variants";

export const metadata: Metadata = {
  title: "Retreat Venues",
  description: "Visit our fine selection of venues in Ubud where to host retreats. The largest online resource dedicated exclusively to retreat centers in Bali.",
};

export default function RetreatVenuesPage() {
  const ubud = listings.retreatVenues[0];
  return (
    <>
      <PageHero
        title="Seeking that perfect spot to host a retreat?"
        subtitle="Basic packages that free you from the time-consuming details, so you can focus on your group."
        image="/images/retreat-venues/IMG_5231-web-site-HERO-Retreat-Venues-HOME.jpg"
        images={["/images/retreat-venues/IMG_1396cropped2-web-site-retreat-venues.jpg", "/images/retreat-venues/DSC_2916b-2nd-x-2000.jpg", "/images/home/IMG_5088-2000-web.jpg"]}
      >
        <Button href={CONTACT_HREF} variant="light">
          Let&rsquo;s start co-creating
        </Button>
      </PageHero>

      <Editorial title="Basic packages, endless possibilities" paragraphs={VENUES_MORE.intro} />

      <Section tone="mist" compact>
        <SectionTitle title="In what setting would you like your retreat?" center className="!mb-0" />
      </Section>
      <SettingTiles active="In & Around Ubud" />

      {/* Why Ubud: copy + counting facts beside a parallax photo. */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <WordReveal text="Why Ubud?" className="font-display text-6xl font-bold md:text-7xl" />
          {VENUES_MORE.ubud.map((p, i) => (
            <Reveal key={p} as="p" delay={0.1 + i * 0.08} className="mt-4 max-w-xl body-text text-ink-soft">
              {p}
            </Reveal>
          ))}
          <Stagger as="dl" className="mt-10 grid max-w-xl grid-cols-3 border-y border-ink/15">
            {VENUES_MORE.ubudFacts.map((f) => (
              <StaggerItem key={f.label} className="py-5 pr-3">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-5xl font-bold leading-none text-dusk md:text-6xl">
                  <Counter value={f.value} />
                </dd>
                <dd className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">{f.label}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <Parallax reveal className="relative aspect-[4/3] w-full lg:aspect-[5/4]">
          <Image src="/images/retreat-venues/IMG_1396cropped2-web-site-retreat-venues.jpg" alt="Rice terraces near Ubud" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </Parallax>
        </div>
      </Section>


      <Section id="inandaroundubud">
        <SectionTitle
          title={ubud.heading}
          lead={`${ubud.cards.length} hand-picked venues in Bali’s cultural heart`}
          action={<Button href="/retreat-centers" variant="outline">Show me more venues</Button>}
        />
        <CardGrid cards={ubud.cards} />
      </Section>

      <FeatureList title="The essentials, already arranged" items={PACKAGE_INCLUDES} tone="ink" />

      <Faq title="Before you choose" items={GENERAL_FAQ.slice(1, 5)} tone="mist" />

      <PanoramaConnect image="/images/retreat-venues/IMG_1396cropped2-web-site-retreat-venues.jpg" />
    </>
  );
}
