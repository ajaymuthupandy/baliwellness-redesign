import Image from "next/image";
import Link from "next/link";
import PageHero from "./PageHero";
import Section, { SectionTitle } from "./Section";
import Button from "./Button";
import FillGrid from "./FillGrid";
import Gallery from "./Gallery";
import { Statement, Steps } from "./TextBlocks";
import { Parallax, Reveal, Stagger, StaggerItem, WordReveal } from "./motion";
import { localRoute, venues, type Venue } from "@/lib/content";
import { HOME_MORE } from "@/lib/copy";
import { CONTACT_HREF } from "@/lib/site";
import { PostcardConnect } from "./connect/variants";
import { sharpest } from "@/lib/images";

export default function VenueDetail({ venue: v }: { venue: Venue }) {
  const price = v.price?.match(/\$\s?\d[\d,]*/)?.[0];
  const priceNote = v.price?.match(/per person[^.]*/i)?.[0];
  const introImage = v.gallery[0] ?? v.hero;
  // Gallery photos are ~700px, so the full-bleed backdrop uses the large hero/contact shot; thumbnails come from the gallery.
  const connectImg = sharpest([v.hero, v.contactImage], 1)[0];
  const connectThumbs = sharpest(v.gallery, 3, [introImage]);
  const prev = venues.find((x) => `/${x.category}/${x.slug}` === localRoute(v.prev));
  const next = venues.find((x) => `/${x.category}/${x.slug}` === localRoute(v.next));

  return (
    <>
      <PageHero title={v.title} image={v.hero} images={v.gallery.slice(0, 4)} subtitle={v.facts.map((f) => f.heading).slice(0, 2).join(" · ")} tall>
        <div className="flex flex-wrap gap-3">
          <Button href={CONTACT_HREF} variant="light">
            Request a quote
          </Button>
          {price && <span className="inline-flex items-center bg-ink/40 px-4 text-sm font-semibold tracking-wide backdrop-blur">From {price} pp / day</span>}
        </div>
      </PageHero>

      {/* Key facts strip */}
      <section className="bg-gold-soft">
        <Stagger className="mx-auto grid max-w-7xl divide-y divide-gold px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          {v.facts.map((f) => (
            <StaggerItem key={f.heading} className="py-7 md:px-6 md:first:pl-0 md:last:pr-0">
              <h2 className="font-display text-4xl font-bold">{f.heading}</h2>
              <ul className="mt-2 space-y-1 text-lg text-ink-soft">
                {f.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {v.description && <Statement text={v.description} />}

      {/* Overview: the full venue story beside a parallax photo. */}
      {v.intro.length > 0 && introImage && (
        <section className="grid bg-mist md:grid-cols-2">
          <Parallax reveal className="relative min-h-[360px]">
            <Image src={introImage} alt={v.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Parallax>
          <div className="flex items-center px-4 py-10 sm:px-8 md:py-14 lg:px-14">
            <div className="max-w-xl">
              <WordReveal text="The venue" className="font-display text-6xl font-bold md:text-7xl" />
              {v.intro.map((p, i) => (
                <Reveal key={p} as="p" delay={0.05 * i} className="mt-4 body-text text-ink-soft">
                  {p}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Facilities */}
      {v.features.length > 0 && (
        <Section>
          <SectionTitle title="Facilities" lead="What the venue offers your group, room by room and space by space" />
          <FillGrid>
            {v.features.map((f) => (
              <article key={f.title} className="h-full border-t-2 border-gold bg-mist p-6 transition-colors duration-500 hover:bg-gold-soft">
                <h3 className="font-display text-4xl font-bold">{f.title}</h3>
                <ul className="mt-3 space-y-2 text-lg leading-relaxed text-ink-soft">
                  {f.body.map((b) => (
                    <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rounded-full before:bg-dusk">
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </FillGrid>
        </Section>
      )}

      {v.gallery.length > 1 && (
        <Section tone="mist">
          <SectionTitle title="Gallery" lead={`${v.gallery.length} photos — tap to view full screen`} />
          <Gallery images={v.gallery.slice(1)} title={v.title} />
        </Section>
      )}

      {/* Package */}
      <section className="grid bg-ink text-white md:grid-cols-2">
        <Parallax reveal className="relative min-h-[320px] md:order-2">
          {(v.contactImage ?? v.hero) && <Image src={(v.contactImage ?? v.hero)!} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
        </Parallax>
        <div className="px-4 py-10 sm:px-8 md:py-14 lg:px-14">
          <WordReveal text="Package cost" className="font-display text-6xl font-bold md:text-7xl" />
          {price ? (
            <Reveal as="p" delay={0.1} className="mt-2">
              <span className="font-display text-7xl font-bold text-gold md:text-8xl">From {price}</span>
              <span className="mt-1 block text-sm uppercase tracking-[0.14em] text-white/70">{priceNote ?? "per person / per day, low season"}</span>
            </Reveal>
          ) : (
            <p className="mt-2 text-lg text-white/80">Contact us for a personalized quote.</p>
          )}
          <p className="mt-5 max-w-lg body-text text-white/75">
            Rates vary with season, room category and group size. Every package can be extended with excursions, ceremonies, healers and private sessions.
          </p>
          {v.includes.length > 0 && (
            <Stagger as="ul" className="mt-6 flex flex-wrap gap-2">
              {v.includes.map((it) => (
                <StaggerItem key={it} as="li" className="border border-white/25 px-3 py-1.5 text-sm">
                  {it.split(" Do not hesitate")[0]}
                </StaggerItem>
              ))}
            </Stagger>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={CONTACT_HREF} variant="gold">
              Get a personalized quote
            </Button>
            <Button href="/excursions-activities" variant="outline">
              Add excursions
            </Button>
          </div>
        </div>
      </section>

      <Steps title="How it works" steps={HOME_MORE.steps} tone="white" />

      {(prev || next) && (
        <nav className="grid grid-cols-2 border-t border-line" aria-label="More venues">
          {[prev, next].map((x, i) =>
            x ? (
              <Link key={x.slug} href={`/${x.category}/${x.slug}`} className={`group block px-4 py-8 transition-colors hover:bg-mist sm:px-8 ${i ? "border-l border-line text-right" : ""}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">{i ? "Next venue →" : "← Previous venue"}</span>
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

      <PostcardConnect
        title={v.title}
        kind={v.category === "retreat-venues" ? "Retreat Venue" : "Retreat Center"}
        image={connectImg ?? "/images/retreat-venues/DSC_2916b-2nd-x-2000.jpg"}
        thumbs={connectThumbs}
      />
    </>
  );
}
