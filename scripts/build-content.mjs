// Turns scripts/raw/pages.json into structured content/*.json and downloads images.
// Usage: node scripts/build-content.mjs [--images]
import fs from "node:fs/promises";
import path from "node:path";

const raw = JSON.parse(await fs.readFile("scripts/raw/pages.json", "utf8"));
const withImages = process.argv.includes("--images");
const UA = { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };

const images = new Map(); // remote url -> local public path
// "Could not get image!" placeholders on the live site, plus the decorative watermark texture.
const BROKEN = new Set(["background4.jpg", "background6-1.jpg", "IMG_1321.jpg", "Papaun-5-web.jpg", "NW-BALI-Sailing-at-Menjagan-Bali-Yoga-website.jpg"]);
function img(url, folder) {
  if (!url || BROKEN.has(path.basename(url))) return null;
  const u = url.replace(/^http:/, "https:").replace("//baliwellnessretreat.com", "//www.baliwellnessretreat.com")
    .replace(/\/\/staging\d*\.baliwellnessretreat\.com\/staging/, "//www.baliwellnessretreat.com");
  if (!images.has(u)) images.set(u, `/images/${folder}/${path.basename(new URL(u).pathname)}`);
  return images.get(u);
}

const isFooter = (s) => s.blocks.some((b) => /Bali Wellness Retreat& Yoga/.test(b.text)) || s.blocks.some((b) => b.tag === "li" && b.text === "Follow");
const FORM_LABEL = /^(Name|Email Address|Queries|Approximate Number of guests|Dates for your retreat|Number of rooms|Meals \?.*|Airport transfers\?|Additional services\?)$/;
const sectionsOf = (p) => p.sections.filter((s) => !isFooter(s) && (s.blocks.length || s.images.length));
const slugOf = (key) => key.replace(/^detail:/, "").split("/").pop();
const localHref = (h) => (h ? h.replace(/^https?:\/\/(www\.)?baliwellnessretreat\.com/, "").replace(/%20$/, "") || "/" : null);
const titleOf = (p) => p.title.replace(/\s*[-|–]\s*Bali Wellness Retreat.*$/i, "").trim();

function buildVenue(p) {
  const slug = slugOf(p.key);
  const category = p.key.split("/")[0].slice(7);
  const folder = `venues/${slug}`;
  const secs = sectionsOf(p);
  const v = { slug, category, title: "", metaTitle: titleOf(p), description: p.description, hero: null, facts: [], intro: [], features: [], gallery: [], price: null, includes: [], contactImage: null, prev: null, next: null };

  const first = secs[0];
  v.hero = img(first?.images[0], folder);
  let group = null;
  for (const b of first?.blocks ?? []) {
    if (b.tag === "h1") v.title = b.text;
    else if (/^h[2-4]$/.test(b.tag)) v.facts.push((group = { heading: b.text, items: [] }));
    else if (group && (b.tag === "h5" || b.tag === "h6" || b.tag === "p")) group.items.push(b.text);
  }

  const gallerySec = secs.slice(1).reduce((best, s) => (s.images.length > (best?.images.length ?? 0) ? s : best), null);
  for (const s of secs.slice(1)) {
    const priceIdx = s.blocks.findIndex((b) => /Package Cost/i.test(b.text));
    if (priceIdx >= 0) {
      v.contactImage = img(s.images[0], folder);
      for (const b of s.blocks.slice(priceIdx + 1)) {
        if (FORM_LABEL.test(b.text)) continue;
        if (/rates start at/i.test(b.text)) v.price = b.text;
        else if (b.text.includes("•")) v.includes = b.text.split("•").map((t) => t.trim()).filter(Boolean);
      }
      continue;
    }
    if (s === gallerySec) {
      v.gallery = s.images.map((u) => img(u, folder)).filter(Boolean);
      let f = null;
      for (const b of s.blocks) {
        if (b.tag === "a" && /previous/i.test(b.text)) v.prev = localHref(b.href);
        else if (b.tag === "a" && /next/i.test(b.text)) v.next = localHref(b.href);
        else if (b.tag === "a") continue;
        else if (/^h[2-6]$/.test(b.tag)) {
          f = v.features.find((x) => x.title === b.text) ?? null;
          if (!f) v.features.push((f = { title: b.text, body: [] }));
        } else if (b.tag === "p" && !/Please explore the options/i.test(b.text)) {
          if (!f) v.features.push((f = { title: "Highlights", body: [] }));
          f.body.push(b.text);
        }
      }
      continue;
    }
    for (const b of s.blocks) {
      if (b.tag === "h2" && !v.title) v.title = b.text;
      if (b.tag === "p" && !FORM_LABEL.test(b.text)) v.intro.push(b.text);
    }
  }
  if (!v.title) v.title = v.metaTitle;
  return v;
}

// Image from the gallery module paired with this slider heading (see scrape.mjs rows).
const rowImage = (s, heading, folder) => img(s.rows?.find((r) => r.heading === heading)?.images[0], folder);

function buildExcursion(p) {
  const slug = slugOf(p.key);
  const folder = `excursions/${slug}`;
  const secs = sectionsOf(p);
  const e = { slug, title: "", metaTitle: titleOf(p), description: p.description, hero: img(secs[0]?.images[0], folder), introImage: null, intro: [], sections: [], gallery: [], prev: null, next: null };
  for (const s of secs.slice(1)) {
    const isIntro = !e.intro.length && s.blocks.some((b) => b.tag === "h2");
    if (isIntro) {
      e.introImage = img(s.images[0], folder);
      for (const b of s.blocks) {
        if (b.tag === "h2" && !e.title) e.title = b.text;
        else if (b.tag === "p") e.intro.push(b.text);
      }
      continue;
    }
    const imgs = s.images.map((u) => img(u, folder));
    e.gallery.push(...imgs.filter(Boolean));
    // Slider modules repeat the heading on every slide; consecutive repeats form one group.
    let group = null;
    for (const b of s.blocks) {
      if (b.tag === "a" && /previous/i.test(b.text)) e.prev = localHref(b.href);
      else if (b.tag === "a" && /next/i.test(b.text)) e.next = localHref(b.href);
      else if (b.tag === "a") continue;
      else if (/^h[2-6]$/.test(b.tag)) {
        if (group?.title !== b.text) e.sections.push((group = { title: b.text, body: [], img: rowImage(s, b.text, folder) }));
      } else if (b.tag === "p" || b.tag === "li") {
        const m = b.text.match(/^([^:]{3,45}):\s+(.+)$/);
        if (!group && m) e.sections.push({ title: m[1], body: [m[2]], img: null });
        else if (!group) e.sections.push((group = { title: "", body: [b.text], img: null }));
        else group.body.push(b.text);
      }
    }
  }

  if (!e.title) e.title = e.metaTitle;
  return e;
}

const venues = [];
const excursions = [];
for (const [key, p] of Object.entries(raw)) {
  if (!key.startsWith("detail:")) continue;
  if (/^detail:(retreat-venues|retreat-centers)\//.test(key)) venues.push(buildVenue(p));
  else if (/^detail:excursions-activities\//.test(key)) excursions.push(buildExcursion(p));
  else if (key === "detail:the-balinese-water-purification-ceremony") {
    const e = buildExcursion(p);
    e.slug = "the-balinese-water-purification-ceremony";
    excursions.push(e);
  }
}

// Listing cards (title, href, image) per listing section.
function cards(pageKey, folder) {
  return sectionsOf(raw[pageKey])
    .filter((s) => s.cards.length)
    .map((s) => ({
      heading: s.blocks.find((b) => b.tag === "h2")?.text ?? "",
      cards: s.cards.filter((c) => c.title).map((c) => ({ title: c.title, href: localHref(c.href), img: img(c.img, folder) })),
    }));
}
const listings = {
  home: cards("home", "home"),
  retreatVenues: cards("retreat-venues", "listing"),
  retreatCenters: cards("retreat-centers", "listing"),
  excursions: cards("excursions", "listing"),
};

// Page-level hero / background images for main pages.
const pageImages = {};
for (const k of ["home", "retreat-venues", "retreat-centers", "excursions", "about", "testimonials", "contact", "terms", "insurance"]) {
  pageImages[k] = sectionsOf(raw[k]).map((s) => s.images.filter((u) => !s.cards.some((c) => c.img === u)).map((u) => img(u, k)));
}
pageImages.logo = "/images/brand/logo.png";
pageImages.badge = img("https://www.baliwellnessretreat.com/wp-content/uploads/2025/10/bali-done-right_city-badge-03-003-PHOTO.gif", "brand");

// Terms: short un-punctuated lines are headings; the address block at the end is dropped.
const terms = [];
for (const b of sectionsOf(raw.terms)[1].blocks) {
  if (b.tag !== "p") continue;
  if (/^Validity$/.test(b.text)) break;
  const isHeading = b.text.length < 40 && !/[.:;]$/.test(b.text) && !/^(-|[A-C]\.\s|\d\.)/.test(b.text);
  if (isHeading) terms.push({ title: b.text, body: [] });
  else terms.at(-1)?.body.push(b.text);
}

await fs.mkdir("content", { recursive: true });
await fs.writeFile("content/terms.json", JSON.stringify(terms, null, 2));
await fs.writeFile("content/venues.json", JSON.stringify(venues, null, 2));
await fs.writeFile("content/excursions.json", JSON.stringify(excursions, null, 2));
await fs.writeFile("content/listings.json", JSON.stringify(listings, null, 2));
await fs.writeFile("content/page-images.json", JSON.stringify(pageImages, null, 2));

console.log("venues", venues.length, "excursions", excursions.length, "images", images.size);
for (const v of venues) {
  const miss = ["hero", "price"].filter((k) => !v[k]).concat(v.intro.length ? [] : ["intro"], v.facts.length ? [] : ["facts"]);
  console.log(`  ${v.category}/${v.slug}: gallery ${v.gallery.length}, features ${v.features.length}${miss.length ? "  MISSING " + miss.join(",") : ""}`);
}
for (const e of excursions) console.log(`  exc/${e.slug}: intro ${e.intro.length}, sections ${e.sections.length} (img ${e.sections.filter((x) => x.img).length}), gallery ${e.gallery.length}${e.hero ? "" : " NO HERO"}`);

if (withImages) {
  let n = 0;
  const entries = [...images];
  const worker = async () => {
    while (entries.length) {
      const [u, local] = entries.shift();
      const dest = path.join("public", local);
      try {
        await fs.access(dest);
        continue;
      } catch {}
      let buf = null;
      for (let attempt = 0; attempt < 4 && !buf; attempt++) {
        try {
          const res = await fetch(u, { headers: UA });
          if (!res.ok) {
            console.warn("  !", res.status, u);
            break;
          }
          buf = Buffer.from(await res.arrayBuffer());
        } catch {
          await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
        }
      }
      if (!buf) continue;
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.writeFile(dest, buf);
      if (++n % 50 === 0) console.log("  downloaded", n);
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log("downloaded", n);
}
