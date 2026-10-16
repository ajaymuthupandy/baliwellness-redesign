import Image from "next/image";
import HeroSlider from "@/components/HeroSlider";
import Section, { SectionTitle } from "@/components/Section";
import Button from "@/components/Button";
import CardGrid from "@/components/CardGrid";
import SettingTiles from "@/components/SettingTiles";
import Faq from "@/components/Faq";
import { TestimonialGrid } from "@/components/Testimonials";
import { FeatureList, Steps } from "@/components/TextBlocks";
import { Counter, Reveal, Stagger, StaggerItem, WordReveal } from "@/components/motion";
import { GENERAL_FAQ, HOME, HOME_MORE, HOME_TESTIMONIALS } from "@/lib/copy";
import { listings } from "@/lib/content";
import { CONTACT_HREF } from "@/lib/site";

export default function Home() {
  const popular = listings.home[0];

  return (
    <>
      <HeroSlider slides={HOME.slides} />

      {/* Intro: framed portrait image beside the copy and counting stats, inside the page container. */}
      <section className="bg-mist py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-14">
        <Reveal className="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
          <Image src={HOME.intro.image} alt="Retreat group in Bali" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </Reveal>
        <div className="flex flex-col justify-center">
          <WordReveal as="h1" text={HOME.intro.title} className="font-display text-6xl font-bold md:text-7xl" />
          <Reveal as="p" delay={0.15} className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            {HOME.intro.body}
          </Reveal>
          <Reveal delay={0.25} className="mt-7 flex flex-wrap gap-3">
            <Button href="/retreat-venues">Retreat venues</Button>
            <Button href={CONTACT_HREF} variant="outline">
              Contact us
            </Button>
          </Reveal>
          <Stagger as="dl" className="mt-10 grid grid-cols-2 gap-px overflow-hidden bg-line sm:grid-cols-4">
            {HOME.stats.map((s) => (
              <StaggerItem key={s.label} className="bg-white p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-5xl font-bold leading-none text-dusk">
                  <Counter value={s.value} />
                </dd>
                <dd className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-ink-soft">{s.label}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        </div>
      </section>

      <Section tone="white" compact>
        <SectionTitle title="In what setting would you like your retreat?" lead="Four corners of Bali, each with its own rhythm." className="!mb-0" small />
      </Section>
      <SettingTiles />

      <Steps
        title="Co-creating your retreat"
        lead="From the first message to the farewell dinner, four simple steps — and a team that carries the details for you."
        steps={HOME_MORE.steps}
        small
      />

      <Section>
        <SectionTitle
          title="Some of our most popular venues"
          lead="Our listed venues can be found across all of Bali"
          small
          action={<Button href="/retreat-venues" variant="outline">Explore more options</Button>}
        />
        <CardGrid cards={popular.cards} max={3} tall />
      </Section>

      <FeatureList title="Everything behind the scenes" items={HOME_MORE.care} tone="ink" small />

      <Section tone="gold">
        <SectionTitle
          title="Blog"
          lead="From retreat leaders who trusted us with their groups"
          small
          action={<Button href="/all-about-us/testimonials">Read more</Button>}
        />
        <TestimonialGrid items={HOME_TESTIMONIALS} />
      </Section>

      <Faq title="Good to know" lead="The questions retreat leaders ask us most. Anything else — just write." items={GENERAL_FAQ} small />
    </>
  );
}
