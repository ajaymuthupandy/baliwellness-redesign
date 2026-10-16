"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { EASE } from "./motion";

/** Mosaic of the first photos (no gaps at any width) + full-screen lightbox for all of them. */
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const shown = images.slice(0, images.length >= 9 ? 9 : images.length >= 5 ? 5 : images.length);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  if (!images.length) return null;

  // 9 → 4-col mosaic with a 2×2 lead; 5 → 4-col with 2×2 lead; fewer → simple even row.
  const mosaic = shown.length >= 5;
  const evenCols = ["", "grid-cols-1", "grid-cols-2", "grid-cols-1 sm:grid-cols-3", "grid-cols-2 md:grid-cols-4"][shown.length] ?? "";
  return (
    <>
      <div className={`grid gap-2 ${mosaic ? "grid-cols-2 md:grid-cols-4 md:auto-rows-[180px] lg:auto-rows-[210px]" : evenCols}`}>
        {shown.map((src, i) => {
          const lead = mosaic && i === 0;
          const isLast = i === shown.length - 1 && images.length > shown.length;
          return (
            <motion.button
              key={src + i}
              initial={{ opacity: 0, y: 30, clipPath: "inset(12% 0% 0% 0%)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.9, delay: (i % 5) * 0.07, ease: EASE }}
              type="button"
              onClick={() => setOpen(i)}
              className={`group relative overflow-hidden bg-mist ${lead ? "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto" : "aspect-[4/3] md:aspect-auto"} ${!mosaic ? "md:h-72" : ""}`}
              aria-label={`Open photo ${i + 1} of ${images.length}`}
            >
              <Image src={src} alt={`${title} photo ${i + 1}`} fill sizes={lead ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
              {isLast && (
                <span className="absolute inset-0 grid place-items-center bg-ink/55 font-display text-4xl font-bold text-white">+{images.length - shown.length} photos</span>
              )}
            </motion.button>
          );
        })}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95" role="dialog" aria-modal="true" aria-label={`${title} gallery`} onClick={() => setOpen(null)}>
          <div className="relative h-[80svh] w-[92vw]" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open]} alt={`${title} photo ${open + 1}`} fill sizes="92vw" className="object-contain" />
          </div>
          <p className="absolute left-4 top-4 text-sm font-semibold tracking-widest text-white/70">
            {open + 1} / {images.length}
          </p>
          <button type="button" onClick={() => setOpen(null)} className="absolute right-3 top-2 size-12 text-4xl text-white/80 hover:text-white" aria-label="Close">
            &times;
          </button>
          <button type="button" onClick={(e) => (e.stopPropagation(), step(-1))} className="absolute left-2 top-1/2 size-12 -translate-y-1/2 text-5xl text-white/80 hover:text-white" aria-label="Previous photo">
            &#8249;
          </button>
          <button type="button" onClick={(e) => (e.stopPropagation(), step(1))} className="absolute right-2 top-1/2 size-12 -translate-y-1/2 text-5xl text-white/80 hover:text-white" aria-label="Next photo">
            &#8250;
          </button>
        </div>
      )}
    </>
  );
}
