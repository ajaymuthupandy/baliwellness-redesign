"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { EASE } from "./motion";
import { NAV, SITE, CONTACT_HREF } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Dropdown dismissed by a click stays shut until the pointer leaves its menu item.
  const [dismissed, setDismissed] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useEffect(() => setOpen(false), [pathname]);

  const dismissDropdown = (href: string) => {
    setDismissed(href);
    (document.activeElement as HTMLElement | null)?.blur();
  };
  // Tuck the header away while reading down the page; bring it back on any upward scroll.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 8);
    setHidden(y > 240 && y > prev + 2);
    if (y < prev - 2) setHidden(false);
  });
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <motion.header
      animate={{ y: hidden && !open ? "-100%" : "0%" }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`sticky top-0 z-50 h-[var(--header-h)] bg-white/90 backdrop-blur-md transition-shadow ${scrolled ? "shadow-[0_1px_12px_rgb(0_0_0/0.08)]" : ""}`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label={SITE.name}>
          <Image src={SITE.logo} alt="" width={52} height={52} priority className="size-12 sm:size-[52px]" />
          <span className="font-display text-[1.7rem] font-bold leading-none sm:text-3xl">
            Bali Wellness Retreat
            <span className="block font-sans text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-ink-soft">& Yoga Travel</span>
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href} className="group relative" onMouseLeave={() => dismissed === item.href && setDismissed(null)}>
                <Link
                  href={item.href}
                  onClick={() => dismissDropdown(item.href)}
                  className={`relative block px-3 py-2 text-[0.82rem] font-semibold uppercase tracking-[0.12em] transition-colors hover:text-gold-deep ${isActive(item.href) ? "text-gold-deep" : "text-ink"}`}
                >
                  {item.label}
                  {isActive(item.href) && <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-gold" />}
                </Link>
                {item.children && (
                  <ul
                    className={`invisible absolute left-0 top-full min-w-56 translate-y-1 border-t-2 border-gold bg-white py-2 opacity-0 shadow-lg transition-all ${dismissed === item.href ? "" : "group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"}`}
                  >
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} onClick={() => dismissDropdown(item.href)} className="block px-4 py-2 text-sm font-medium text-ink-soft hover:bg-gold-soft hover:text-ink">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="ml-2">
              <Link href={CONTACT_HREF} className="block bg-ink px-4 py-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-gold-deep">
                Enquire
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="relative size-10 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute left-2 right-2 h-0.5 bg-ink transition-transform ${open ? "top-1/2 rotate-45" : "top-3"}`} />
          <span className={`absolute left-2 right-2 top-1/2 h-0.5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-2 right-2 h-0.5 bg-ink transition-transform ${open ? "top-1/2 -rotate-45" : "bottom-3"}`} />
        </button>
      </div>

      {open && (
        <nav
          className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-white px-4 pb-8 lg:hidden"
          aria-label="Mobile"
          onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        >
          <ul className="divide-y divide-line">
            {NAV.map((item) => (
              <li key={item.href} className="py-3">
                <Link href={item.href} className="font-display text-3xl font-bold">
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mt-1 grid grid-cols-2 gap-x-4">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block py-1.5 text-sm font-medium text-ink-soft">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link href={CONTACT_HREF} className="mt-4 block bg-ink py-3 text-center text-sm font-semibold uppercase tracking-[0.14em] text-white">
            Let&rsquo;s start co-creating
          </Link>
        </nav>
      )}
    </motion.header>
  );
}
