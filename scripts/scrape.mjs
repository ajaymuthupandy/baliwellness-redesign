// One-off scraper: dumps live-site content per section and downloads images.
// Usage: node scripts/scrape.mjs [--images]
import * as cheerio from "cheerio";
import fs from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://www.baliwellnessretreat.com";
const OUT = path.resolve("scripts/raw");
const IMG_DIR = path.resolve("public/images");
const withImages = process.argv.includes("--images");

const PAGES = {
  home: "/",
  "retreat-venues": "/retreat-venues/",
  "retreat-centers": "/retreat-centers/",
  excursions: "/excursions-activities/",
  about: "/all-about-us/",
  testimonials: "/all-about-us/testimonials/",
  contact: "/all-about-us/contact-us/",
  terms: "/all-about-us/terms-and-conditions/",
  insurance: "/all-about-us/travel-insurance/",
};

const UA = { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };
const clean = (s) => s.replace(/\s+/g, " ").trim();
// Strip WordPress size suffixes (-300x200) to get the original upload.
const original = (u) => u.replace(/-\d+x\d+(?=\.(jpe?g|png|gif|webp)$)/i, "");

function imagesIn($, el) {
  const urls = new Set();
  $(el)
    .find("img")
    .addBack("img")
    .each((_, img) => {
      const src = $(img).attr("data-src") || $(img).attr("data-lazy-src") || $(img).attr("src");
      if (src && src.includes("/wp-content/uploads/")) urls.add(original(src));
    });
  $(el)
    .find("[style*='background-image'], [data-bg]")
    .addBack("[style*='background-image'], [data-bg]")
    .each((_, n) => {
      const style = ($(n).attr("style") || "") + " " + ($(n).attr("data-bg") || "");
      for (const m of style.matchAll(/url\(['"]?([^'")]+)/g))
        if (m[1].includes("/wp-content/uploads/")) urls.add(original(m[1]));
    });
  // Lazy-loaded parallax backgrounds live in <style> tags inside the section.
  $(el)
    .find("style, noscript")
    .each((_, n) => {
      for (const m of $(n).html().matchAll(/(?:url\(|src=")['"]?([^'")]+\/wp-content\/uploads\/[^'")\s]+)/g)) urls.add(original(m[1]));
    });
  return [...urls];
}

function cardsIn($, el) {
  const cards = [];
  $(el)
    .find(".et_pb_blurb")
    .each((_, b) => {
      const title = clean($(b).find("h4, .et_pb_module_header").first().text());
      const href = $(b).find("a[href]").first().attr("href") || null;
      const imgs = imagesIn($, b);
      const text = clean($(b).find(".et_pb_blurb_description").text());
      if (title || imgs.length) cards.push({ title, href, img: imgs[0] || null, text });
    });
  return cards;
}

async function scrapePage(key, url, inlineCss) {
  const html = await (await fetch(ORIGIN + url, { headers: UA })).text();
  const $ = cheerio.load(html);
  // Divi puts section background images in inline <style> rules keyed by class.
  const css = $("style").text() + inlineCss;
  const bgByClass = {};
  for (const m of css.matchAll(/\.(et_pb_[a-z_]+_\d+)[^{]*\{[^}]*background-image:[^}]*?url\(['"]?([^'")]+)/g))
    if (m[2].includes("/wp-content/uploads/")) (bgByClass[m[1]] ||= new Set()).add(original(m[2]));

  const sections = [];
  $("#main-content .et_pb_section").each((i, sec) => {
    const s = { index: i, cls: $(sec).attr("class"), id: $(sec).attr("id") || null, blocks: [] };
    const bgs = new Set(imagesIn($, sec));
    for (const c of ($(sec).attr("class") || "").split(/\s+/)) bgByClass[c]?.forEach((u) => bgs.add(u));
    $(sec)
      .find("[class*='et_pb_']")
      .each((_, n) => {
        for (const c of ($(n).attr("class") || "").split(/\s+/)) bgByClass[c]?.forEach((u) => bgs.add(u));
      });
    s.images = [...bgs];
    s.cards = cardsIn($, sec);
    // Divi pattern: a gallery module directly followed by the slider holding its text.
    s.rows = [];
    $(sec)
      .find(".et_pb_slider")
      .each((_, slider) => {
        const heading = clean($(slider).find(".et_pb_slide_title").first().text());
        const gallery = $(slider).prevAll(".et_pb_gallery").first();
        const imgs = gallery.length ? imagesIn($, gallery) : [];
        if (heading) s.rows.push({ heading, images: imgs });
      });
    $(sec)
      .find("h1,h2,h3,h4,h5,h6,p,li,a.et_pb_button,blockquote")
      .each((_, n) => {
        const tag = n.tagName.toLowerCase();
        if (tag === "p" && $(n).closest("li").length) return;
        const text = clean($(n).text());
        if (!text) return;
        const b = { tag, text };
        const href = tag === "a" ? $(n).attr("href") : $(n).find("a").first().attr("href");
        if (href) b.href = href;
        s.blocks.push(b);
      });
    sections.push(s);
  });

  const links = new Set();
  $("#main-content a[href]").each((_, a) => {
    const h = $(a).attr("href");
    if (/baliwellnessretreat\.com\/[a-z0-9-]+\//.test(h)) links.add(h.split("#")[0]);
  });

  return { key, url, title: clean($("title").text()), description: $("meta[name=description]").attr("content") || "", sections, links: [...links] };
}

async function download(u, dir) {
  const name = path.basename(new URL(u).pathname);
  const dest = path.join(IMG_DIR, dir, name);
  try {
    await fs.access(dest);
    return;
  } catch {}
  const res = await fetch(u, { headers: UA });
  if (!res.ok) return console.warn("  ! ", res.status, u);
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
}

await fs.mkdir(OUT, { recursive: true });
const home = await (await fetch(ORIGIN, { headers: UA })).text();
const cssLinks = [...home.matchAll(/href=['"]([^'"]+et-cache[^'"]+\.css[^'"]*)/g)].map((m) => m[1]);
let inlineCss = "";
for (const c of cssLinks) inlineCss += await (await fetch(c, { headers: UA })).text();

const all = {};
const queue = Object.entries(PAGES);
const seen = new Set(Object.values(PAGES));
while (queue.length) {
  const [key, url] = queue.shift();
  console.log("scrape", url);
  const page = await scrapePage(key, url, inlineCss);
  all[key] = page;
  // Follow venue/center detail pages one level deep from listing pages.
  if (["retreat-venues", "retreat-centers", "excursions"].includes(key)) {
    for (const l of page.links) {
      const p = new URL(l).pathname;
      if (!seen.has(p) && !p.startsWith("/all-about-us") && !p.startsWith("/wp-")) {
        seen.add(p);
        queue.push([`detail:${p.replace(/^\/|\/$/g, "")}`, p]);
      }
    }
  }
}
await fs.writeFile(path.join(OUT, "pages.json"), JSON.stringify(all, null, 2));
console.log("pages:", Object.keys(all).length);

if (withImages) {
  for (const page of Object.values(all)) {
    const dir = page.key.startsWith("detail:") ? `venues/${page.key.slice(7)}` : page.key;
    for (const s of page.sections) for (const u of s.images) await download(u, dir);
  }
  console.log("images done");
}
