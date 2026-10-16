import Image from "next/image";
import Link from "next/link";
import type { Card } from "@/lib/content";
import { Stagger, StaggerItem } from "./motion";

const BASE_SPAN = ["", "col-span-1", "col-span-2"];
const LG_SPAN = ["", "lg:col-span-1", "lg:col-span-2", "lg:col-span-3", "lg:col-span-4"];

/** Spans that make the last row fill all `cols` columns, so no row is left half empty. */
function spans(n: number, cols: number) {
  const out = Array<number>(n).fill(1);
  const r = n % cols;
  if (!r) return out;
  const base = Math.floor(cols / r);
  const extra = cols % r;
  for (let i = 0; i < r; i++) out[n - r + i] = base + (i < extra ? 1 : 0);
  return out;
}

export function pickColumns(n: number, max: 3 | 4 = 4) {
  if (max === 4 && n % 4 === 0) return 4;
  if (n % 3 === 0) return 3;
  return max === 4 && n >= 8 ? 4 : 3;
}

export default function CardGrid({ cards, max = 4, tall }: { cards: Card[]; max?: 3 | 4; tall?: boolean }) {
  const lg = pickColumns(cards.length, max);
  const lgSpans = spans(cards.length, lg);
  const baseSpans = spans(cards.length, 2);
  return (
    <Stagger className={`grid grid-cols-2 gap-2 sm:gap-3 ${lg === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {cards.map((c, i) => (
        <StaggerItem key={c.title + i} className={`${BASE_SPAN[baseSpans[i]]} ${LG_SPAN[lgSpans[i]]}`}>
          <ImageCard card={c} tall={tall} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ImageCard({ card, className = "", tall }: { card: Card; className?: string; tall?: boolean }) {
  const inner = (
    <>
      {card.img && (
        <Image
          src={card.img}
          alt={card.title}
          fill
          sizes="(min-width: 1024px) 33vw, 50vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
      )}
      <div className="overlay-dark absolute inset-0" />
      <div className="absolute inset-0 bg-dusk/0 transition-colors duration-500 group-hover:bg-dusk/25" />
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-3 text-white sm:p-4">
        <h3 className="font-display text-[1.6rem] font-bold leading-none drop-shadow transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl md:text-[2.1rem]">{card.title}</h3>
        {card.href ? (
          <span className="shrink-0 translate-x-1 text-xl opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden>
            &rarr;
          </span>
        ) : (
          <span className="shrink-0 bg-gold px-2 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-ink">Coming soon</span>
        )}
      </div>
    </>
  );
  const cls = `group relative block overflow-hidden bg-mist ${tall ? "h-56 sm:h-80 lg:h-96" : "h-44 sm:h-64 lg:h-72"} ${className}`;
  return card.href ? (
    <Link href={card.href} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
