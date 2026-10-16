import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { FaqList } from "@/components/Faq";

import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import terms from "@/content/terms.json";
import { TERMS_INTRO } from "@/lib/copy";
import { SITE } from "@/lib/site";
import { HelpDeskConnect } from "@/components/connect/interactive";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Booking of any of the programs or services in this website means a full acceptance of these General Terms and Conditions.",
};

export default function TermsPage() {
  const half = Math.ceil(terms.length / 2);
  const toItems = (list: typeof terms) => list.map((t) => ({ q: t.title, a: t.body.join("\n\n") }));
  return (
    <>
      <PageHero title="Terms & Conditions" image="/images/terms/indian-book-1154591-terms-and-conditions-web.jpg" images={["/images/home/back2.jpg"]} />

      <section className="bg-white pt-10 md:pt-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal as="p" className="text-xl leading-relaxed text-ink-soft md:text-2xl md:leading-relaxed">
            {TERMS_INTRO}
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid gap-x-12 lg:grid-cols-2">
          <FaqList items={toItems(terms.slice(0, half))} initial={null} />
          <FaqList items={toItems(terms.slice(half))} initial={null} />
        </div>
        <Stagger className="mt-12 grid gap-4 bg-mist p-6 text-sm text-ink-soft sm:grid-cols-3">
          <StaggerItem>
            <strong className="block text-ink">Wellness Retreats, Inc.</strong>9420 West Flagler Street, Miami, FL 33174
          </StaggerItem>
          <StaggerItem>
            <strong className="block text-ink">PT. Putra Sari Abadi</strong>Perum. Multi Permai Sading, Bali, Indonesia · License no: 556.3/00005.11/KPPT
          </StaggerItem>
          <StaggerItem>
            <strong className="block text-ink">Validity</strong>1 January 2022 – 31 December 2050 ·{" "}
            <a href={`mailto:${SITE.email}`} className="underline">
              {SITE.email}
            </a>
          </StaggerItem>
        </Stagger>
      </Section>

      <HelpDeskConnect image="/images/terms/indian-book-1154591-terms-and-conditions-web.jpg" />
    </>
  );
}
