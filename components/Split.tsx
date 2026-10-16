import Image from "next/image";
import { Parallax, Reveal } from "./motion";

/** 50/50 image + content block. The image stretches to the content height, so there is no empty column. */
export default function Split({
  image,
  alt = "",
  reverse,
  children,
  tone = "white",
  minH = "min-h-[340px]",
}: {
  image: string;
  alt?: string;
  reverse?: boolean;
  children: React.ReactNode;
  tone?: "white" | "mist" | "gold" | "ink";
  minH?: string;
}) {
  const bg = { white: "bg-white", mist: "bg-mist", gold: "bg-gold-soft", ink: "bg-ink text-white" }[tone];
  return (
    <section className={`grid md:grid-cols-2 ${bg}`}>
      <Parallax reveal className={`relative ${minH} ${reverse ? "md:order-2" : ""}`}>
        <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </Parallax>
      <div className="flex items-center px-4 py-10 sm:px-8 md:py-14 lg:px-14">
        <Reveal className="max-w-xl" x={reverse ? -30 : 30} y={0}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
