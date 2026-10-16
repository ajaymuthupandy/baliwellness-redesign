import Link from "next/link";
import { CONTACT_HREF, SITE } from "@/lib/site";

/** Ink section that sits flush on the footer, joined by a full-width gold seam; every page variant sits inside it. */
export function Shell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`relative isolate overflow-hidden border-b border-gold/30 bg-ink text-white ${className}`}>
      {children}
    </section>
  );
}

export function ContactLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-10 gap-y-3 text-sm ${className}`}>
      <a href={`mailto:${SITE.email}`} className="font-semibold text-gold hover:text-white">
        {SITE.email}
      </a>
      <Link href={CONTACT_HREF} className="font-semibold text-white/80 hover:text-gold">
        Full retreat questionnaire &rarr;
      </Link>
    </div>
  );
}
