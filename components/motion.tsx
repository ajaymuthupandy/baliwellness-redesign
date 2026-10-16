"use client";

import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { useEffect, useRef } from "react";

/** Shared easing: a soft "settle" curve that suits the slow, calm tone of the brand. */
export const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Honour the OS "reduce motion" setting for every animation below. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Thin gold bar along the top edge that tracks page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gold" style={{ scaleX }} />;
}

const TAGS = { div: motion.div, li: motion.li, p: motion.p, article: motion.article, figure: motion.figure, span: motion.span } as const;

/** Fade + rise when the element scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  as?: keyof typeof TAGS;
}) {
  const M = TAGS[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

const staggerParent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

/** Children wrapped in <StaggerItem> cascade in one after another. */
export function Stagger({ children, className, as = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "ul" | "dl" | "ol" }) {
  const M = { div: motion.div, ul: motion.ul, dl: motion.dl, ol: motion.ol }[as];
  return (
    <M className={className} variants={staggerParent} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {children}
    </M>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "li" | "article" | "figure" }) {
  const M = { div: motion.div, li: motion.li, article: motion.article, figure: motion.figure }[as];
  return (
    <M className={className} variants={staggerChild}>
      {children}
    </M>
  );
}

/** Headline whose words slide up out of a mask, one after another. */
export function WordReveal({
  text,
  className,
  as = "h2",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
}) {
  const M = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p }[as];
  const words = text.split(" ");
  return (
    <M
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%", rotate: 4 }, show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } } }}
          >
            {w}
            {i < words.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </M>
  );
}

function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

/** Large statement whose words "ink in" as the reader scrolls through it. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  if (reduce) return <p className={className}>{text}</p>;
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <ScrollWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

/**
 * Image layer that drifts slower than the page (parallax) and optionally wipes open on first view.
 * Put a `fill` <Image> inside; the wrapper must be positioned by `className` (e.g. "absolute inset-0").
 */
export function Parallax({
  children,
  className = "relative",
  amount = 0.12,
  reveal = false,
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number;
  reveal?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const shift = (amount / (1 + 2 * amount)) * 100;
  const y = useTransform(scrollYProgress, [0, 1], [`-${shift}%`, `${shift}%`]);
  const pad = `-${amount * 100}%`;
  return (
    <motion.div
      ref={ref}
      className={`overflow-hidden ${className}`}
      initial={reveal ? { clipPath: "inset(0% 0% 100% 0%)" } : false}
      whileInView={reveal ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <motion.div className="absolute inset-x-0" style={reduce ? { top: 0, bottom: 0 } : { top: pad, bottom: pad, y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Counts up to a stat like "50+", "30 yrs" or "100%" the first time it is seen. */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const mv = useMotionValue(0);
  const text = useTransform(mv, (n) => (match ? `${match[1]}${Math.round(n)}${match[3]}` : value));

  useEffect(() => {
    if (!inView || !match) return;
    const controls = animate(mv, target, { duration: 1.8, ease: EASE });
    return () => controls.stop();
  }, [inView, match, mv, target]);

  return (
    <motion.span ref={ref} className={className} aria-label={value}>
      {text}
    </motion.span>
  );
}

/** Vertical line that draws itself as the reader scrolls through the container. */
export function ScrollLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  return (
    <div ref={ref} aria-hidden className={`absolute w-px bg-line ${className}`}>
      <motion.div className="h-full w-full origin-top bg-dusk" style={{ scaleY: scrollYProgress }} />
    </div>
  );
}
