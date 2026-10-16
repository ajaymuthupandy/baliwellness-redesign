"use client";

import { useState } from "react";

type Field =
  | { name: string; label: string; type: "text" | "email" | "url" | "number" | "date"; required?: boolean; half?: boolean }
  | { name: string; label: string; type: "select"; options: string[]; half?: boolean }
  | { name: string; label: string; type: "textarea" };

const QUICK: Field[] = [
  { name: "name", label: "Name", type: "text", required: true, half: true },
  { name: "email", label: "Email address", type: "email", required: true, half: true },
  { name: "message", label: "Queries", type: "textarea" },
];

// Mirrors the questionnaire on the original contact page.
const FULL: Field[] = [
  { name: "name", label: "Your name", type: "text", required: true, half: true },
  { name: "email", label: "Your email", type: "email", required: true, half: true },
  { name: "country", label: "Country", type: "text", half: true },
  { name: "website", label: "Website", type: "url", half: true },
  { name: "group", label: "Type of group", type: "select", options: ["Yoga", "YTT", "Meditation", "Life Coaching", "Other"], half: true },
  { name: "price", label: "Price range", type: "select", options: ["Budget", "Mid-range", "5-star"], half: true },
  { name: "start", label: "Start date", type: "date", half: true },
  { name: "end", label: "End date", type: "date", half: true },
  {
    name: "location",
    label: "Preferred location in Bali",
    type: "select",
    options: ["Near the sea", "Near the action", "Near Ubud", "In the mountains", "Somewhere peaceful and full of Zen"],
    half: true,
  },
  { name: "participants", label: "Estimated participants", type: "number", half: true },
  { name: "diet", label: "Dietary preference", type: "select", options: ["Local Food", "Vegetarian", "Super Healthy", "Non-Vegetarian"], half: true },
  { name: "meals", label: "Meals", type: "select", options: ["Full Board", "Half Board"], half: true },
  { name: "excursions", label: "Include excursions", type: "select", options: ["Yes", "No", "Not sure, need more details"] },
  { name: "message", label: "Share more about what you envision", type: "textarea" },
];

const LIGHT = "w-full border border-line bg-white px-3 py-2.5 text-[0.95rem] outline-none transition-colors focus:border-ink";
const DARK = "w-full border border-white/15 bg-white/[0.06] px-3 py-2.5 text-[0.95rem] text-white outline-none transition-colors placeholder:text-white/40 focus:border-gold focus:bg-white/10";

export default function ContactForm({
  variant = "quick",
  submitLabel = "Send",
  dark,
  defaultMessage,
  inline,
  hidden,
}: {
  variant?: "quick" | "full";
  submitLabel?: string;
  dark?: boolean;
  defaultMessage?: string;
  /** Name, email, message and button on a single row from md up. */
  inline?: boolean;
  /** Extra values sent with the enquiry (e.g. a chosen setting). */
  hidden?: Record<string, string>;
}) {
  const input = dark ? DARK : LIGHT;
  const [done, setDone] = useState(false);
  const fields = variant === "full" ? FULL : QUICK;

  if (done)
    return (
      <div className={`p-8 text-center ${dark ? "border border-gold/40 bg-white/5" : "bg-gold-soft"}`}>
        <p className={`font-display text-5xl font-bold ${dark ? "text-gold" : ""}`}>Thank you!</p>
        <p className={`mt-2 ${dark ? "text-white/70" : "text-ink-soft"}`}>We&rsquo;ve received your message and will be in touch shortly to start co-creating.</p>
      </div>
    );

  return (
    <form
      noValidate={false}
      className={inline ? "grid gap-3 md:grid-cols-[1fr_1fr_1.4fr_auto] md:items-end" : "grid grid-cols-2 gap-3"}
      onSubmit={(e) => {
        e.preventDefault();
        if (e.currentTarget.reportValidity()) setDone(true);
      }}
    >
      {hidden && Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      {fields.map((f) => {
        const id = `${variant}-${f.name}`;
        const span = inline ? "" : f.type !== "textarea" && f.half ? "col-span-2 sm:col-span-1" : "col-span-2";
        return (
          <div key={f.name} className={span}>
            <label htmlFor={id} className={`mb-1 block text-xs font-semibold uppercase tracking-[0.12em] ${dark ? "text-white/60" : "text-ink-soft"}`}>
              {f.label}
              {"required" in f && f.required && <span className={dark ? "text-gold" : "text-dusk"}> *</span>}
            </label>
            {f.type === "textarea" && inline ? (
              <input id={id} name={f.name} type="text" defaultValue={defaultMessage} className={input} />
            ) : f.type === "textarea" ? (
              <textarea id={id} name={f.name} rows={4} defaultValue={f.name === "message" ? defaultMessage : undefined} className={input} />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} className={input} defaultValue="">
                <option value="" disabled>
                  Please choose an option
                </option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input id={id} name={f.name} type={f.type} required={f.required} min={f.type === "number" ? 1 : undefined} className={input} />
            )}
          </div>
        );
      })}
      <button
        type="submit"
        className={`${inline ? "md:px-8" : "col-span-2 mt-1 sm:col-span-1 sm:justify-self-start sm:px-10"} py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.16em] transition-colors ${dark ? "bg-gold text-ink hover:bg-white" : "bg-ink text-white hover:bg-dusk"}`}
      >
        {submitLabel}
      </button>
    </form>
  );
}
