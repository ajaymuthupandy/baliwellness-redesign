"use client";

import { useState } from "react";

/** UI only for now: validates and shows a success state. Wire to Mailchimp/API later. */
export default function NewsletterForm({ dark }: { dark?: boolean }) {
  const [done, setDone] = useState(false);

  if (done) return <p className={`mt-3 font-display text-3xl font-bold ${dark ? "text-gold" : "text-dusk"}`}>We are now connected. Thank you!</p>;

  return (
    <form
      className="mt-3 flex"
      onSubmit={(e) => {
        e.preventDefault();
        if (e.currentTarget.checkValidity()) setDone(true);
      }}
    >
      <label htmlFor={dark ? "nl-email-footer" : "nl-email"} className="sr-only">
        Email address
      </label>
      <input
        id={dark ? "nl-email-footer" : "nl-email"}
        type="email"
        required
        placeholder="Your email"
        className={`min-w-0 flex-1 px-3 py-2.5 text-sm outline-none ${dark ? "bg-white/10 text-white placeholder:text-white/50 focus:bg-white/15" : "border border-line bg-white focus:border-ink"}`}
      />
      <button type="submit" className="bg-gold px-4 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-white">
        Subscribe
      </button>
    </form>
  );
}
