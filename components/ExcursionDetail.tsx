import Image from "next/image";
import Link from "next/link";
import PageHero from "./PageHero";
import Section, { SectionTitle } from "./Section";
import Button from "./Button";
import Gallery from "./Gallery";
import { FeatureList, Statement } from "./TextBlocks";
import { Parallax, Reveal, WordReveal } from "./motion";
import { excursionHref, excursions, localRoute, type Excursion } from "@/lib/content";
import { EXCURSIONS_MORE } from "@/lib/copy";
import { CONTACT_HREF } from "@/lib/site";
import { TicketConnect } from "./connect/variants";
import { sharpest } from "@/lib/images";

export default function ExcursionDetail({ excursion: e }: { excursion: Excursion }) {
  const hero = e.hero ?? e.gallery[0] ?? null;
  // Topics without their own photo borrow unused gallery photos, so rows stay balanced.
  const used = new Set(e.sections.map((s) => s.img).filter(Boolean));
  const spare = e.gallery.filter((g) => !used.has(g) && g !== hero);
  const sections = e.sections.map((s) => ({ ...s, img: s.img ?? spare.shift() ?? null }));
  const introImage = e.introImage ?? spare.shift() ?? hero;
  const gallery = spare;
  const find = (href: string | null) => excursions.find((x) => excursionHref(x) === localRoute(href));
  const prev = find(e.prev);
  const next = find(e.next);

  return (
    <>
      <PageHero title={e.title} image={hero} images={e.gallery.slice(0, 4)}>
        <Button href={CONTACT_HREF} variant="light">
          Add to my retreat
        </Button>
      </PageHero>

      {e.description && <Statement text={e.description} />}

      {e.intro.length > 0 && (
        <section className="grid bg-mist md:grid-cols-2">
          {introImage && (
            <Parallax reveal className="relative min-h-[360px]">
              <Image src={introImage} alt={e.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </Parallax>
          )}
          <div className={`flex items-center px-4 py-10 sm:px-8 md:py-14 lg:px-14 ${introImage ? "" : "md:col-span-2"}`}>
            <div className="max-w-xl">
              <WordReveal text="The experience" className="font-display text-6xl font-bold md:text-7xl" />
              {e.intro.map((p, i) => (
                <Reveal key={p} as="p" delay={0.05 * i} className="mt-4 body-text text-ink-soft">
                  {p}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Each topic as an editorial row: photo and full text, alternating sides. */}
      {sections.length > 0 && (
        <section className="bg-white py-10 md:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionTitle title={sections.every((s) => s.img) ? "Highlights" : "Sessions"} />
            <div className="space-y-14 md:space-y-24">
              {sections.map((s, i) => {
                const heading = (
                  <div>
                    {s.title && <h3 className="font-display text-5xl font-bold">{s.title}</h3>}
                  </div>
                );
                const body = (
                  <div className="space-y-3 body-text text-ink-soft">
                    {s.body.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                  </div>
                );
                return s.img ? (
                  <article key={s.title + i} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                    <Parallax reveal className={`relative aspect-[4/3] ${i % 2 ? "md:order-2" : ""}`}>
                      <Image src={s.img} alt={s.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    </Parallax>
                    <Reveal x={i % 2 ? -30 : 30} y={0} className="space-y-4">
                      {heading}
                      {body}
                    </Reveal>
                  </article>
                ) : (
                  <article key={s.title + i} className="grid gap-4 border-t border-ink/15 pt-8 md:grid-cols-[1fr_2fr] md:gap-14">
                    <Reveal>{heading}</Reveal>
                    <Reveal delay={0.1}>{body}</Reveal>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <FeatureList title="Before you go" items={EXCURSIONS_MORE.goodToKnow} cols={2} tone="ink" />

      {gallery.length > 0 && (
        <Section tone="mist">
          <SectionTitle title="Gallery" />
          <Gallery images={gallery} title={e.title} />
        </Section>
      )}

      {(prev || next) && (
        <nav className="grid grid-cols-2 border-t border-line" aria-label="More experiences">
          {[prev, next].map((x, i) =>
            x ? (
              <Link key={x.slug} href={excursionHref(x)} className={`group block px-4 py-8 transition-colors hover:bg-mist sm:px-8 ${i ? "border-l border-line text-right" : ""}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">{i ? "Next →" : "← Previous"}</span>
                <span className={`block font-display text-3xl font-bold transition-transform duration-500 group-hover:text-dusk md:text-5xl ${i ? "group-hover:-translate-x-2" : "group-hover:translate-x-2"}`}>
                  {x.title}
                </span>
              </Link>
            ) : (
              <span key={i} />
            ),
          )}
        </nav>
      )}

      <TicketConnect title={e.title} image={sharpest([hero, ...e.gallery], 1)[0] ?? "/images/excursions/DSC_5772-hero.jpg"} />
    </>
  );
}
