import { Reveal, ScrollLine, ScrollWords, Stagger, StaggerItem, WordReveal } from "./motion";

type Tone = "white" | "mist" | "gold" | "ink";
const tones: Record<Tone, string> = { white: "bg-white", mist: "bg-mist", gold: "bg-gold-soft", ink: "bg-ink text-white" };

/** Oversized statement whose words ink in as you scroll — a pause between image-heavy sections. */
export function Statement({ text, by, tone = "white" }: { text: string; by?: string; tone?: Tone }) {
  return (
    <section className={`${tones[tone]} py-10 md:py-14`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollWords text={text} className="text-balance text-3xl font-medium leading-[1.25] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.4rem]" />
        {by && (
          <Reveal className="mt-8 font-display text-3xl font-bold text-dusk md:text-4xl" y={12}>
            — {by}
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Long-form copy: Headline on the left, flowing paragraphs (with drop cap) on the right. */
export function Editorial({
  title,
  paragraphs,
  aside,
  tone = "white",
  id,
}: {
  title: string;
  paragraphs: string[];
  aside?: React.ReactNode;
  tone?: Tone;
  id?: string;
}) {
  return (
    <section id={id} className={`${tones[tone]} scroll-mt-[var(--header-h)] py-10 md:py-14`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <WordReveal text={title} className="font-display text-6xl font-bold md:text-7xl" />
          {aside && <Reveal delay={0.2} className="mt-6">{aside}</Reveal>}
        </div>
        <div className="body-text space-y-5 text-ink-soft">
          {paragraphs.map((p, i) => (
            <Reveal
              key={p}
              as="p"
              delay={i * 0.08}
              className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[5.2rem] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-dusk" : ""}
            >
              {p}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Numbered process: sticky intro on the left, steps on the right joined by a line that draws on scroll. */
export function Steps({
  title,
  lead,
  steps,
  tone = "mist",
  small,
}: {
  title: string;
  lead?: string;
  steps: { title: string; text: string }[];
  tone?: Tone;
  /** Keeps the compact text used on the home page. */
  small?: boolean;
}) {
  return (
    <section className={`${tones[tone]} py-10 md:py-14`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <WordReveal text={title} className="font-display text-6xl font-bold md:text-7xl" />
          {lead && (
            <Reveal delay={0.15} as="p" className={`mt-4 max-w-md text-ink-soft ${small ? "text-lg leading-relaxed" : "lead-text"}`}>
              {lead}
            </Reveal>
          )}
        </div>
        <ol className="relative">
          <ScrollLine className="bottom-8 left-[1.6rem] top-8" />
          {steps.map((s, i) => (
            <Reveal key={s.title} as="li" delay={0.05} x={24} y={0} className="relative grid grid-cols-[3.25rem_1fr] gap-5 pb-6 last:pb-0">
              <span className="relative z-10 grid size-[3.25rem] place-items-center rounded-full border border-dusk bg-white font-display text-3xl font-bold text-dusk">
                {i + 1}
              </span>
              <div className="pt-1">
                <h3 className="font-display text-4xl font-bold">{s.title}</h3>
                <p className={`mt-1 text-ink-soft ${small ? "text-lg leading-relaxed" : "body-text"}`}>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Text-only feature grid: titles and short descriptions, separated by hairlines. */
export function FeatureList({
  title,
  items,
  tone = "white",
  cols = 3,
  small,
}: {
  title?: string;
  items: { title: string; text: string }[];
  tone?: Tone;
  cols?: 2 | 3;
  /** Keeps the compact text used on the home page. */
  small?: boolean;
}) {
  const dark = tone === "ink";
  return (
    <section className={`${tones[tone]} py-10 md:py-14`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {title && <WordReveal text={title} className="max-w-3xl font-display text-6xl font-bold md:text-7xl" />}
        <Stagger className={`mt-6 grid gap-x-10 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
          {items.map((it) => (
            <StaggerItem key={it.title} className={`group border-t py-6 ${dark ? "border-white/15" : "border-ink/15"}`}>
              <h3 className="font-display text-4xl font-bold transition-transform duration-500 group-hover:translate-x-1.5">{it.title}</h3>
              <p className={`mt-1.5 ${small ? "leading-relaxed" : "body-text"} ${dark ? "text-white/70" : "text-ink-soft"}`}>{it.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

