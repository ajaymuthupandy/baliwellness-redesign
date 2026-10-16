"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export type Slide = { image: string; title: string };

const SLIDE_MS = 6000;

/** Full-bleed hero: slides cross-fade on a timer, title anchored bottom-left. No controls. */
export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, slides.length]);

  return (
    <section className="relative isolate h-[calc(100svh-var(--header-h))] min-h-[480px] overflow-hidden bg-ink text-white">
      <AnimatePresence initial={false}>
        <motion.div
          key={slides[index].image}
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <Image src={slides[index].image} alt="" fill priority={index === 0} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="overlay-dark absolute inset-0 -z-10" />

      <div className="mx-auto flex h-full max-w-7xl items-end px-4 pb-10 sm:px-6 md:pb-14">
        <h1 className="max-w-4xl font-display text-5xl font-bold leading-[1.05] drop-shadow md:text-7xl lg:text-8xl">{slides[index].title}</h1>
      </div>
    </section>
  );
}
