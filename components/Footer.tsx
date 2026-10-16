import Image from "next/image";
import Link from "next/link";
import { NAV, SITE, SOCIAL, CONTACT_HREF } from "@/lib/site";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:px-6 md:grid-cols-2 md:py-8 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
        <div>
          <Link href="/" className="flex items-center gap-3 text-white">
            <Image src={SITE.logo} alt="" width={44} height={44} className="size-11" />
            <span className="font-display text-2xl font-bold leading-none">
              Bali Wellness Retreat
              <span className="block font-sans text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/60">& Yoga Travel</span>
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">The largest online resource dedicated exclusively to retreat centers in Bali.</p>
          <a href={`mailto:${SITE.email}`} className="mt-2 inline-block text-sm font-semibold text-gold hover:text-white">
            {SITE.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-2xl font-bold text-white">Explore</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {NAV.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/all-about-us/testimonials" className="hover:text-gold">
                Testimonials
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Follow</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {SOCIAL.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Badge centred in the space between the Follow links and the next column. */}
          <div className="grid flex-1 place-items-center lg:-mr-6">
            <a
              href="https://www.balidoneright.com/top-travel-agencies-bali/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full ring-1 ring-white/15 transition-[box-shadow] hover:ring-gold"
            >
              <Image src={SITE.badge} alt="Bali Done Right badge" width={80} height={80} unoptimized className="size-20 rounded-full" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold text-white">Let&rsquo;s Connect!</h2>
          <p className="mt-2 text-sm">Hear about our latest venue discoveries first.</p>
          <NewsletterForm dark />
          <Link href={CONTACT_HREF} className="mt-3 inline-block text-sm font-semibold uppercase tracking-[0.14em] text-gold hover:text-white">
            Plan your retreat &rarr;
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-white/50 sm:px-6">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}
          </p>
          <div className="flex gap-4">
            <Link href="/all-about-us/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/all-about-us/travel-insurance" className="hover:text-white">
              Travel Insurance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
