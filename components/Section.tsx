import { Reveal, WordReveal } from "./motion";

type Tone = "white" | "mist" | "gold" | "ink";

const tones: Record<Tone, string> = {
  white: "bg-white",
  mist: "bg-mist",
  gold: "bg-gold-soft",
  ink: "bg-ink text-white",
};

/** Single source of vertical rhythm: every section uses the same tight padding scale. */
export default function Section({
  children,
  tone = "white",
  compact,
  bleed,
  id,
  className = "",
}: {
  children: React.ReactNode;
  tone?: Tone;
  compact?: boolean;
  bleed?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`${tones[tone]} ${compact ? "py-6 md:py-8" : "py-10 md:py-14"} ${className}`}>
      <div className={bleed ? "" : "mx-auto max-w-7xl px-4 sm:px-6"}>{children}</div>
    </section>
  );
}

/** Title + optional one-line lead. An `action` sits on the same row so it costs no extra vertical space. */
export function SectionTitle({
  title,
  lead,
  center,
  action,
  as: Tag = "h2",
  small,
  className = "",
}: {
  title: string;
  lead?: string;
  center?: boolean;
  action?: React.ReactNode;
  as?: "h1" | "h2";
  /** Keeps the compact lead used on the home page. */
  small?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-8 ${center ? "justify-center text-center" : ""} ${className}`}>
      <div className={center ? "mx-auto max-w-2xl" : "max-w-3xl"}>
        <WordReveal as={Tag} text={title} className="font-display text-5xl font-bold md:text-6xl" />
        {lead && (
          <Reveal as="p" delay={0.15} y={12} className={small ? "mt-1 text-lg text-current opacity-75" : "mt-2 lead-text text-current opacity-80"}>
            {lead}
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal delay={0.25} y={12} className="shrink-0">
          {action}
        </Reveal>
      )}
    </div>
  );
}
