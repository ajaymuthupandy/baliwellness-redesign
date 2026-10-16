"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { EASE, Reveal, WordReveal } from "./motion";

export type QA = { q: string; a: string };

/** Accordion list; one answer open at a time, height animated. */
export function FaqList({ items, initial = 0, small }: { items: QA[]; initial?: number | null; small?: boolean }) {
  const [open, setOpen] = useState<number | null>(initial);
  const base = useId();
  return (
    <ul className="border-t border-ink/15">
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <Reveal key={it.q} as="li" delay={i * 0.05} y={16} className="border-b border-ink/15">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-3xl font-bold transition-colors hover:text-dusk md:text-4xl"
            >
              {it.q}
              <motion.span
                aria-hidden
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-current font-sans text-xl font-light"
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={id}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-3xl whitespace-pre-line pb-6 text-ink-soft ${small ? "text-lg leading-relaxed" : "body-text"}`}>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        );
      })}
    </ul>
  );
}

export default function Faq({
  title,
  lead,
  items,
  tone = "white",
  initial = 0,
  small,
}: {
  title: string;
  lead?: string;
  items: QA[];
  tone?: "white" | "mist" | "gold";
  initial?: number | null;
  /** Keeps the compact text used on the home page. */
  small?: boolean;
}) {
  const bg = { white: "bg-white", mist: "bg-mist", gold: "bg-gold-soft" }[tone];
  return (
    <section className={`${bg} py-10 md:py-14`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <WordReveal text={title} className="font-display text-6xl font-bold md:text-7xl" />
          {lead && <p className={`mt-4 max-w-sm text-ink-soft ${small ? "text-lg leading-relaxed" : "lead-text"}`}>{lead}</p>}
        </div>
        <FaqList items={items} initial={initial} small={small} />
      </div>
    </section>
  );
}
