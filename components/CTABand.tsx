import Image from "next/image";
import Button from "./Button";
import { Parallax, Reveal, WordReveal } from "./motion";
import { CONTACT_HREF } from "@/lib/site";

export default function CTABand({
  title,
  image,
  lead = "Tell us about your group and we’ll match you with the right venue.",
  cta = { label: "Let’s start co-creating", href: CONTACT_HREF },
}: {
  title: string;
  image: string;
  lead?: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-dusk text-white">
      <Parallax className="absolute inset-0 -z-10" amount={0.2}>
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="overlay-dusk absolute inset-0 -z-10" />
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-end md:py-16">
        <div>
          <WordReveal text={title} className="font-display text-6xl font-bold drop-shadow md:text-8xl" />
          <Reveal as="p" delay={0.2} className="mt-2 max-w-xl text-lg text-white/90">
            {lead}
          </Reveal>
        </div>
        <Reveal delay={0.35} className="shrink-0">
          <Button href={cta.href} variant="light">
            {cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
