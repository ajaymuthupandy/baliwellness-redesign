import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section, { SectionTitle } from "@/components/Section";
import Button from "@/components/Button";
import Split from "@/components/Split";
import { Editorial, FeatureList, Statement, Steps } from "@/components/TextBlocks";
import { Stagger, StaggerItem } from "@/components/motion";
import { ABOUT, ABOUT_MORE } from "@/lib/copy";
import { TeamConnect } from "@/components/connect/variants";

export const metadata: Metadata = {
  title: "All About Us - Our Team",
  description: "Bali Wellness Retreat & Yoga Travel was originally conceived as Body and Mind Retreats. Meet our team!",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="All About Us" subtitle={ABOUT.story} image={ABOUT.hero} images={["/images/about/IMG_7374-web.jpg", "/images/excursions/IMG_2612-hero.jpg", "/images/home/IMG_0509hero.jpg"]} />

      <Editorial
        title="Born from personal growth"
        paragraphs={ABOUT_MORE.story}
        aside={
          <p className="font-display text-4xl font-bold leading-tight text-dusk">
            Body and Mind Retreats
            <span className="block text-ink-soft">→ Bali Wellness Retreat &amp; Yoga Travel</span>
          </p>
        }
      />

      <FeatureList title="Three reasons leaders return" items={ABOUT.why.map((w) => ({ title: w.title, text: w.text }))} tone="mist" />

      <Statement text={ABOUT_MORE.manifesto} />

      <Split image={ABOUT.map} alt="Hand-drawn map of Bali" minH="min-h-[340px] md:min-h-[480px]" tone="gold">
        <h2 className="font-display text-6xl font-bold md:text-7xl">Why Bali?</h2>
        <p className="mt-3 body-text text-ink-soft">{ABOUT.bali}</p>
        <p className="mt-3 body-text text-ink-soft">
          Add some body nurturing with the help of local healthy juices and food, and the island gives you every ingredient for a deeply felt experience.
        </p>
        <Button href="/retreat-venues" className="mt-6">
          Explore venues
        </Button>
      </Split>

      <Steps title="From Paris to Bali" lead="How a career in travel and events became a life devoted to wellness." steps={ABOUT_MORE.timeline} tone="white" />

      <Section tone="mist">
        <SectionTitle title="Meet the team" lead="The people who make your retreat happen on the ground" />
        <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.team.map((m) => (
            <StaggerItem key={m.name} as="article" className="group flex flex-col bg-white">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={m.img}
                  alt={m.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover grayscale-[35%] transition-[transform,filter] duration-[1200ms] ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="flex-1 p-5">
                <h3 className="font-display text-4xl font-bold">{m.name}</h3>
                <p className="mt-1 text-lg leading-snug text-ink-soft">{m.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <TeamConnect team="/images/about/Jewel-Indonesia-Retreat-Planner-Coordinator-web.jpg" snapshot="/images/about/IMG_7516-web.jpg" />
    </>
  );
}
