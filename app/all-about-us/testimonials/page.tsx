import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section, { SectionTitle } from "@/components/Section";
import { TestimonialGrid } from "@/components/Testimonials";
import { Statement } from "@/components/TextBlocks";
import { Counter, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { TESTIMONIALS, TESTIMONIALS_MORE } from "@/lib/copy";
import { QuoteConnect } from "@/components/connect/variants";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Testimonials from the lovely people who trusted our team in creating a successful retreat in Bali.",
};

const STATS = [
  { value: `${TESTIMONIALS.length}`, label: "Leaders quoted here" },
  { value: "54", label: "Largest group hosted" },
  { value: "8+", label: "Countries of origin" },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Testimonials"
        subtitle="Thank you all for having the courage to have faith in us!"
        image="/images/testimonials/HERO-IMG_2755-Contact-Usb.jpg"
        images={["/images/testimonials/background6.jpg", "/images/excursions/TESTIMONIAL-EXCURSIONS-IMG_7597-web.jpg", "/images/home/IMG_3102.jpg"]}
      />

      <section className="bg-white py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <Reveal as="p" className="text-xl leading-relaxed text-ink-soft md:text-2xl md:leading-relaxed">
            {TESTIMONIALS_MORE.intro}
          </Reveal>
          <Stagger as="dl" className="grid grid-cols-3 border-y border-ink/15">
            {STATS.map((s) => (
              <StaggerItem key={s.label} className="py-5 pr-3">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-5xl font-bold leading-none text-dusk md:text-6xl">
                  <Counter value={s.value} />
                </dd>
                <dd className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">{s.label}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Statement tone="ink" text={`“${TESTIMONIALS_MORE.featured.quote}”`} by={TESTIMONIALS_MORE.featured.by} />


      <Section tone="gold">
        <SectionTitle title="Kind words" lead="Yoga studios, teacher trainings, holistic centers and private groups" />
        <TestimonialGrid items={TESTIMONIALS} />
      </Section>
      <QuoteConnect image="/images/about/IMG20200301125747-web-export.jpg" quote={TESTIMONIALS[0].quote} name={TESTIMONIALS[0].name} role={TESTIMONIALS[0].role} />
    </>
  );
}
