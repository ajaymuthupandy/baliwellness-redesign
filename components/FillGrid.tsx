import { Children } from "react";
import { Stagger, StaggerItem } from "./motion";

const MD_SPAN = ["", "md:col-span-1", "md:col-span-2"];
const LG_SPAN = ["", "lg:col-span-1", "lg:col-span-2", "lg:col-span-3"];

function spans(n: number, cols: number) {
  const out = Array<number>(n).fill(1);
  const r = n % cols;
  if (!r) return out;
  const base = Math.floor(cols / r);
  const extra = cols % r;
  for (let i = 0; i < r; i++) out[n - r + i] = base + (i < extra ? 1 : 0);
  return out;
}

/** 1 / 2 / 3-column grid whose last row always stretches to the full width. */
export default function FillGrid({ children, className = "", cols = 3 }: { children: React.ReactNode; className?: string; cols?: 2 | 3 }) {
  const items = Children.toArray(children);
  const md = spans(items.length, 2);
  const lg = spans(items.length, cols);
  return (
    <Stagger className={`grid gap-3 md:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""} ${className}`}>
      {items.map((child, i) => (
        <StaggerItem key={i} className={`${MD_SPAN[md[i]]} ${cols === 3 ? LG_SPAN[lg[i]] : ""}`}>
          {child}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
