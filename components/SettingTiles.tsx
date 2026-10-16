import Image from "next/image";
import Link from "next/link";
import { SETTINGS } from "@/lib/copy";
import { Stagger, StaggerItem } from "./motion";

/** Full-bleed row of the four retreat settings from the original site. */
export default function SettingTiles({ active }: { active?: string }) {
  return (
    <Stagger className="grid grid-cols-2 lg:grid-cols-4">
      {SETTINGS.map((s) => (
        <StaggerItem key={s.href}>
        <Link href={s.href} className="group relative isolate block h-56 overflow-hidden sm:h-72 lg:h-[26rem]">
          <Image src={s.img} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="-z-10 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
          <div className={`absolute inset-0 -z-10 transition-colors ${active === s.title ? "bg-dusk/70" : "bg-dusk/45 group-hover:bg-dusk/60"}`} />
          <div className="flex h-full flex-col items-center justify-center p-3 text-center text-white">
            <h3 className="font-display text-4xl font-bold leading-none drop-shadow md:text-5xl">{s.title}</h3>
            <span className="mt-3 border-b border-white/70 pb-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] opacity-90 group-hover:border-gold group-hover:text-gold">
              View venues
            </span>
          </div>
        </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
