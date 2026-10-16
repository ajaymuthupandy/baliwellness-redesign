import { Stagger, StaggerItem } from "./motion";

export type Testimonial = { quote: string; name?: string; role: string };

export function TestimonialCard({ t, className = "" }: { t: Testimonial; className?: string }) {
  return (
    <figure className={`flex h-full flex-col bg-white p-6 shadow-[0_1px_0_rgb(0_0_0/0.04)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgb(68_68_117/0.35)] ${className}`}>
      <span aria-hidden className="h-8 font-serif text-6xl leading-none text-gold">&ldquo;</span>
      <blockquote className="mt-1 flex-1 text-[1.02rem] leading-relaxed text-ink-soft">{t.quote}</blockquote>
      <figcaption className="mt-4 border-t border-line pt-3">
        {t.name && <span className="block font-display text-2xl font-bold">{t.name}</span>}
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft/80">{t.role}</span>
      </figcaption>
    </figure>
  );
}

export function TestimonialGrid({ items }: { items: Testimonial[] }) {
  return (
    <Stagger className={`grid gap-3 md:grid-cols-2 ${items.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
      {items.map((t, i) => (
        <StaggerItem key={i} className={items.length % 2 && i === items.length - 1 && items.length % 3 ? "md:col-span-2" : ""}>
          <TestimonialCard t={t} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
