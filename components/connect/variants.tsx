import Image from "next/image";
import ContactForm from "../ContactForm";
import { Parallax, Reveal, WordReveal } from "../motion";
import { ContactLinks, Shell } from "./Shell";

/* Each inner page closes with its own composition. All share the footer's ink, grid and gold hairline. */

/** Retreat Venues — a wide yoga-shala panorama with the form card rising out of it. */
export function PanoramaConnect({ image }: { image: string }) {
  return (
    <Shell>
      <div className="relative h-[46vw] max-h-[560px] min-h-[260px]">
        <Parallax reveal className="absolute inset-0" amount={0.1}>
          <Image src={image} alt="Open-air yoga shala in Ubud" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/10 to-ink" />
        <div className="absolute inset-x-0 top-0 mx-auto max-w-7xl px-4 pt-8 sm:px-6 md:pt-12">
          <span className="bg-ink/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-gold backdrop-blur">Retreat Venues · Ubud</span>
        </div>
      </div>
      <div className="relative mx-auto -mt-28 max-w-7xl px-4 pb-8 sm:px-6 md:-mt-40">
        <div className="grid gap-10 border border-white/10 bg-ink/95 p-6 shadow-2xl backdrop-blur sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <WordReveal text="The possibilities are endless" className="font-display text-5xl font-bold leading-[0.95] md:text-7xl" />
            <Reveal as="p" delay={0.1} className="mt-4 max-w-md text-lg leading-relaxed text-white/70">
              Seen a venue that fits your group? Share your dates and numbers &mdash; we&rsquo;ll check availability and shape the package around you.
            </Reveal>
            <ContactLinks className="mt-8 border-t border-white/10 pt-5" />
          </div>
          <Reveal delay={0.1}>
            <ContactForm dark />
          </Reveal>
        </div>
      </div>
    </Shell>
  );
}

/** Excursions — full-bleed action photo, oversized title, and a single-row form. */
export function AdventureConnect({ image, strip }: { image: string; strip: string[] }) {
  return (
    <Shell>
      <div className="relative min-h-[520px] md:min-h-[600px]">
        <Parallax className="absolute inset-0" amount={0.15}>
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-end px-4 pb-10 sm:px-6 md:min-h-[600px]">
          <WordReveal text="Weave Bali into your retreat" className="max-w-4xl font-display text-6xl font-bold leading-[0.9] drop-shadow-lg md:text-8xl" />
          <Reveal as="p" delay={0.1} className="mt-4 max-w-2xl text-lg text-white/80">
            Rafting, temples, cooking classes or a day on the beach &mdash; tell us what calls to your group and we&rsquo;ll handle guides, transport and timing.
          </Reveal>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <Reveal className="border-y border-white/10 py-6">
          <ContactForm dark inline defaultMessage="" submitLabel="Plan it" />
        </Reveal>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-2">
            {strip.map((src) => (
              <div key={src} className="relative h-16 w-24 overflow-hidden border border-white/10 md:h-20 md:w-32">
                <Image src={src} alt="" fill sizes="128px" className="object-cover" />
              </div>
            ))}
          </div>
          <ContactLinks />
        </div>
      </div>
    </Shell>
  );
}

/** About — a note from the team on the ground, with their photo. */
export function TeamConnect({ team, snapshot }: { team: string; snapshot: string }) {
  return (
    <Shell>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-8 pt-16 sm:px-6 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="relative mb-20 self-center sm:mr-12">
          <Parallax reveal className="relative aspect-[2040/1248] border border-white/10">
            <Image src={team} alt="Our planning team in Bali" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Parallax>
          <Reveal y={40} delay={0.2} className="absolute -bottom-20 -right-4 w-[46%] rotate-2 border-[6px] border-white bg-white shadow-2xl sm:-right-12">
            <div className="relative aspect-[3/2]">
              <Image src={snapshot} alt="Our local guides" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
            </div>
            <p className="py-1 text-center font-display text-xl font-bold text-ink sm:text-2xl">Your team on the ground</p>
          </Reveal>
        </div>
        <div className="flex flex-col justify-center">
          <WordReveal text="Ready to co-create your retreat?" className="font-display text-5xl font-bold leading-[0.95] md:text-7xl" />
          <Reveal as="p" delay={0.1} className="mb-7 mt-4 max-w-md text-lg leading-relaxed text-white/70">
            We&rsquo;re the planners, drivers and guides who carry the details for you. Say hello &mdash; a real person from the team will write back.
          </Reveal>
          <Reveal delay={0.15}>
            <ContactForm dark />
          </Reveal>
          <ContactLinks className="mt-8 border-t border-white/10 pt-5" />
        </div>
      </div>
    </Shell>
  );
}

/** Testimonials — one leader's words beside the form, framed by a welcome photo. */
export function QuoteConnect({ image, quote, name, role }: { image: string; quote: string; name?: string; role?: string }) {
  return (
    <Shell>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-8 pt-16 sm:px-6 md:pt-20 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <Parallax reveal className="relative aspect-[4/3] border border-white/10 sm:mr-10">
            <Image src={image} alt="A Balinese welcome with offerings" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </Parallax>
          <Reveal y={40} delay={0.15} className="relative -mt-24 ml-6 bg-gold p-6 text-ink shadow-2xl sm:ml-16 sm:p-8">
            <span aria-hidden className="absolute -top-9 left-5 font-display text-8xl leading-none text-ink">
              &ldquo;
            </span>
            <blockquote className="font-display text-3xl font-bold leading-tight md:text-4xl">{quote}</blockquote>
            {(name || role) && (
              <p className="mt-4 text-sm">
                {name && <span className="font-bold">{name}</span>}
                {name && role && " · "}
                {role}
              </p>
            )}
          </Reveal>
        </div>
        <div className="border-l-0 border-white/10 lg:border-l lg:pl-16">
          <WordReveal text="Your group could be next" className="font-display text-5xl font-bold leading-[0.95] md:text-6xl" />
          <Reveal as="p" delay={0.1} className="mb-7 mt-3 text-lg text-white/70">
            Studios, teacher trainings and private groups have trusted us with their retreats. Tell us about yours.
          </Reveal>
          <Reveal delay={0.15}>
            <ContactForm dark />
          </Reveal>
          <ContactLinks className="mt-8 border-t border-white/10 pt-5" />
        </div>
      </div>
    </Shell>
  );
}

/** Travel insurance — arched photo, the leader's checklist note, form. */
export function CareConnect({ image, note, points }: { image: string; note: string; points: string[] }) {
  return (
    <Shell>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-8 pt-16 sm:px-6 md:pt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="mx-auto w-full max-w-sm">
          <Parallax reveal className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold/40">
            <Image src={image} alt="" fill sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover" />
          </Parallax>
          <ul className="mt-6 space-y-2 text-sm text-white/75">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-gold" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <WordReveal text="Covered, and cared for" className="font-display text-5xl font-bold leading-[0.95] md:text-7xl" />
          <Reveal as="p" delay={0.1} className="mt-4 max-w-xl border-l-2 border-gold pl-4 text-white/75">
            {note}
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <ContactForm dark defaultMessage="I have a question about travel insurance for our group." />
          </Reveal>
          <ContactLinks className="mt-8 border-t border-white/10 pt-5" />
        </div>
      </div>
    </Shell>
  );
}

/** Venue detail — the venue fills the frame, the enquiry floats over it like a postcard. */
export function PostcardConnect({ title, kind, image, thumbs }: { title: string; kind: string; image: string; thumbs: string[] }) {
  return (
    <Shell>
      <div className="relative">
        <Parallax className="absolute inset-0" amount={0.12}>
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/20" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-8 pt-20 sm:px-6 md:pt-28 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-end">
          <div className="lg:pb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Host your retreat at</p>
            <WordReveal text={title} className="mt-1 font-display text-6xl font-bold leading-[0.9] drop-shadow-lg md:text-8xl" />
            {thumbs.length > 0 && (
              <div className="mt-8 hidden gap-2 sm:flex">
                {thumbs.map((src) => (
                  <div key={src} className="relative h-20 w-28 overflow-hidden border-2 border-white/80 shadow-lg">
                    <Image src={src} alt="" fill sizes="112px" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
          <Reveal delay={0.1} className="border border-white/15 bg-ink/85 p-6 shadow-2xl backdrop-blur-md sm:p-8">
            <p className="font-display text-4xl font-bold">Check availability</p>
            <p className="mb-5 mt-1 text-sm text-white/65">Dates, group size and the retreat you&rsquo;re running &mdash; we&rsquo;ll send a personalized quote.</p>
            <ContactForm dark defaultMessage={`I'm interested in hosting a retreat at ${title}.`} />
            <ContactLinks className="mt-6 border-t border-white/10 pt-4" />
          </Reveal>
        </div>
      </div>
    </Shell>
  );
}

/** Excursion detail — a ticket: photo stub, perforation, booking half. */
export function TicketConnect({ title, image }: { title: string; image: string }) {
  return (
    <Shell>
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 md:pt-20">
        <Reveal className="grid overflow-hidden border border-gold/30 bg-white/[0.03] lg:grid-cols-[1fr_auto_1.1fr]">
          <div className="relative min-h-[280px] lg:min-h-full">
            <Image src={image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Add to your program</p>
              <p className="mt-1 font-display text-5xl font-bold leading-[0.95] md:text-6xl">{title}</p>
            </div>
          </div>
          <div aria-hidden className="relative hidden w-px border-l-2 border-dashed border-gold/40 lg:block">
            <span className="absolute -left-[13px] -top-3 size-6 rounded-full bg-ink" />
            <span className="absolute -bottom-3 -left-[13px] size-6 rounded-full bg-ink" />
          </div>
          <div className="p-6 sm:p-10">
            <WordReveal text="Make it part of your retreat" className="font-display text-5xl font-bold leading-[0.95] md:text-6xl" />
            <p className="mb-6 mt-3 text-white/70">We coordinate guides, transport and timing for your whole group. Tell us when you&rsquo;re coming and how many you are.</p>
            <ContactForm dark defaultMessage={`I'd like to add "${title}" to our retreat.`} />
          </div>
        </Reveal>
        <ContactLinks className="mt-6 justify-end" />
      </div>
    </Shell>
  );
}
