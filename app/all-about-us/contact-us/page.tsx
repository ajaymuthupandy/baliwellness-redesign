import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import { FeatureList } from "@/components/TextBlocks";
import { Parallax, Reveal, Stagger, StaggerItem, WordReveal } from "@/components/motion";
import { CONTACT, CONTACT_MORE, GENERAL_FAQ } from "@/lib/copy";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Let's start co-creating your retreat in Bali!",
  description: "Ready to share a life-changing retreat in Bali? Contact us so we can start co-creating!",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle={CONTACT.lead} image={CONTACT.hero} images={["/images/retreat-venues/IMG_1396cropped2-web-site-retreat-venues.jpg", "/images/excursions/IMG_6846-hero.jpg", "/images/home/back2.jpg"]} />

      <section className="grid lg:grid-cols-[minmax(340px,1fr)_2fr]">
        <aside className="flex flex-col bg-ink text-white">
          <div className="px-4 py-10 sm:px-8 lg:py-14">
            <WordReveal text="Get in touch" className="font-display text-6xl font-bold" />
            <a href={`mailto:${SITE.email}`} className="mt-2 inline-block text-lg font-semibold text-gold transition-colors hover:text-white">
              {SITE.email}
            </a>
            <Stagger className="mt-8 grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
              {CONTACT.offices.map((o) => (
                <StaggerItem key={o.title} className="border-t border-white/15 pt-4">
                  <h3 className="font-display text-3xl font-bold">{o.title}</h3>
                  {o.lines.map((l) => (
                    <p key={l} className="text-sm text-white/75">
                      {l}
                    </p>
                  ))}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Parallax reveal className="relative min-h-64 flex-1">
            <Image src="/images/retreat-venues/IMG_1396cropped2-web-site-retreat-venues.jpg" alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
          </Parallax>
        </aside>
        <div className="max-w-4xl px-4 py-12 sm:px-8 lg:px-12 lg:py-14">
          <WordReveal text="Plan your retreat" className="font-display text-6xl font-bold md:text-7xl" />
          <p className="mb-6 mt-2 body-text text-ink-soft">
            A few details and we&rsquo;ll come back with venue ideas and a quote. Not sure about everything yet? Fill in what you know — we&rsquo;ll work out the rest
            together.
          </p>
          <Reveal delay={0.1}>
            <ContactForm variant="full" submitLabel="Start co-creating" />
          </Reveal>
        </div>
      </section>

      <FeatureList title="What happens next" items={CONTACT_MORE.next} tone="mist" />

      <Faq title="Quick answers" items={GENERAL_FAQ} initial={null} />
    </>
  );
}
