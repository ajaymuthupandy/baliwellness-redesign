"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import ContactForm from "./ContactForm";
import { Parallax, Reveal, WordReveal } from "./motion";

/** Image + quick enquiry form that closes the home page above the footer. Inner pages end with their own design from components/connect. */
export default function ConnectSection() {
  if (usePathname() !== "/") return null;

  return (
    <section className="grid lg:grid-cols-2">
      <div className="relative min-h-[320px]">
        <Parallax reveal className="absolute inset-0">
          <Image src="/images/retreat-venues/DSC_2916b-2nd-x-2000.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </Parallax>
        <div className="overlay-dusk absolute inset-0" />
        <div className="absolute inset-0 flex items-end p-6 sm:p-10">
          <WordReveal as="p" text="Come create your own Wellness experience!" className="font-display text-5xl font-bold text-white drop-shadow md:text-7xl" />
        </div>
      </div>
      <div className="bg-mist px-4 py-10 sm:px-8 lg:px-14 lg:py-14">
        <WordReveal text="Let’s Connect!" className="font-display text-6xl font-bold md:text-7xl" />
        <p className="mb-6 mt-2 text-lg text-ink-soft">Tell us about your retreat and we&rsquo;ll reply personally.</p>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
