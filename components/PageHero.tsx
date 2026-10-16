"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE, WordReveal } from "./motion";

const SLIDE_MS = 5000;

export default function PageHero({
  title,
  image,
  images = [],
  subtitle,
  children,
  tall,
}: {
  title: string;
  image: string | null;
  /** Extra background images; with two or more the hero becomes an auto-advancing slideshow. */
  images?: string[];
  subtitle?: string;
  children?: React.ReactNode;
  tall?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const slides = [...new Set([image, ...images].filter((s): s is string => !!s))];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, slides.length]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Background sinks and zooms slightly while the copy lifts away and fades.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className={`relative isolate flex items-end overflow-hidden bg-dusk ${tall ? "min-h-[72svh]" : "min-h-[56svh] md:min-h-[62svh]"}`}>
      {slides.length > 0 && (
        <motion.div className="absolute inset-0 -z-10" style={reduce ? undefined : { y: bgY, scale: bgScale }}>
          <AnimatePresence initial={false}>
            <motion.div
              key={slides[index]}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            >
              {/* Slow Ken Burns drift on each slide. */}
              <motion.div className="absolute inset-0" initial={{ scale: 1 }} animate={{ scale: 1.08 }} transition={{ duration: SLIDE_MS / 1000 + 2, ease: "linear" }}>
                <Image src={slides[index]} alt="" fill priority={index === 0} sizes="100vw" className="object-cover" />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 md:left-auto md:right-24 md:translate-x-0">
          {slides.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              className={`h-1 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-white" : "w-3 bg-white/45 hover:bg-white/80"}`}
            />
          ))}
        </div>
      )}
      <div className="overlay-dusk absolute inset-0 -z-10" />
      <motion.div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-24 text-white sm:px-6 md:pb-16" style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
        <WordReveal as="h1" text={title} className="max-w-5xl font-display text-6xl font-bold drop-shadow-sm md:text-8xl lg:text-[6.5rem]" />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="mt-3 max-w-2xl text-lg font-medium text-white/90 md:text-xl"
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease: EASE }} className="mt-6">
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
