"use client";

import Image from "next/image";
import { useState } from "react";
import ContactForm from "../ContactForm";
import { Reveal, WordReveal } from "../motion";
import { ContactLinks, Shell } from "./Shell";

type Setting = { id: string; title: string; lead: string; image: string };

/** More options — pick the setting you picture; the choice travels with the enquiry. */
export function SettingsConnect({ settings }: { settings: Setting[] }) {
  const [pick, setPick] = useState(settings[0].id);
  const chosen = settings.find((s) => s.id === pick)!;

  return (
    <Shell>
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <WordReveal text="Find your corner of Bali" className="font-display text-5xl font-bold leading-[0.95] md:text-7xl" />
          <p className="max-w-sm text-white/65">Pick the setting you picture and tell us about your group &mdash; we&rsquo;ll match the center.</p>
        </div>

        <div role="radiogroup" aria-label="Preferred setting" className="mt-10 grid gap-3 md:grid-cols-3">
          {settings.map((s) => {
            const on = s.id === pick;
            return (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPick(s.id)}
                className={`group relative aspect-[16/10] overflow-hidden border-2 text-left transition-colors ${on ? "border-gold" : "border-transparent hover:border-white/30"}`}
              >
                <Image src={s.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className={`object-cover transition-transform duration-700 group-hover:scale-105 ${on ? "" : "brightness-75"}`} />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <span>
                    <span className="block font-display text-4xl font-bold leading-none">{s.title}</span>
                    <span className="mt-1 block text-sm text-white/75">{s.lead}</span>
                  </span>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full border-2 ${on ? "border-gold bg-gold text-ink" : "border-white/60"}`}>
                    {on && <span className="text-sm font-bold">&#10003;</span>}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <Reveal className="mt-8 grid gap-8 border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:grid-cols-[0.6fr_1.4fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/50">Your setting</p>
            <p className="mt-1 font-display text-5xl font-bold text-gold">{chosen.title}</p>
            <ContactLinks className="mt-6 flex-col !gap-y-2" />
          </div>
          <ContactForm dark hidden={{ setting: chosen.title }} />
        </Reveal>
      </div>
    </Shell>
  );
}

const TOPICS = ["Bookings", "Deposits & payments", "Cancellations", "Something else"];

/** Terms — a quiet help desk: choose a topic, ask in plain words. */
export function HelpDeskConnect({ image }: { image: string }) {
  const [topic, setTopic] = useState(TOPICS[0]);

  return (
    <Shell>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-8 pt-16 sm:px-6 md:pt-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <div className="flex items-start gap-5">
            <div className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden border border-white/10 sm:w-32">
              <Image src={image} alt="" fill sizes="128px" className="object-cover" />
            </div>
            <WordReveal text="Questions about our terms?" className="font-display text-5xl font-bold leading-[0.95] md:text-6xl" />
          </div>
          <Reveal as="p" delay={0.1} className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
            Ask anything before you commit &mdash; we&rsquo;ll explain it plainly.
          </Reveal>
          <ContactLinks className="mt-8 border-t border-white/10 pt-5" />
        </div>
        <Reveal delay={0.1}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-white/60">Topic</p>
          <div role="radiogroup" aria-label="Topic" className="mb-6 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={t === topic}
                onClick={() => setTopic(t)}
                className={`border px-4 py-2 text-sm transition-colors ${t === topic ? "border-gold bg-gold text-ink" : "border-white/20 text-white/80 hover:border-white/50"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <ContactForm dark hidden={{ topic }} submitLabel="Ask us" />
        </Reveal>
      </div>
    </Shell>
  );
}
