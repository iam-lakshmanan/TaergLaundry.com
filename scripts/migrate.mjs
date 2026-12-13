import fs from "node:fs/promises";
import path from "node:path";
import { load } from "cheerio";
import sharp from "sharp";
const archive = process.env.LEGACY_ARCHIVE || ".legacy/";
await fs.mkdir(archive, { recursive: true });
for (const [file, url] of [
  ["pages.json", "https://taerglaundry.com/wp-json/wp/v2/pages?per_page=100"],
  [
    "posts.json",
    "https://taerglaundry.com/wp-json/wp/v2/posts?per_page=100&_embed",
  ],
  ["home.html", "https://taerglaundry.com/"],
]) {
  try {
    await fs.access(path.join(archive, file));
  } catch {
    const response = await fetch(url);
    if (!response.ok) throw new Error(url + " " + response.status);
    await fs.writeFile(path.join(archive, file), await response.text());
  }
}

const pages = JSON.parse(
  await fs.readFile(path.join(archive, "pages.json"), "utf8"),
);
const posts = JSON.parse(
  await fs.readFile(path.join(archive, "posts.json"), "utf8"),
);
const page = (s) => pages.find((p) => p.slug === s);
const blocks = (h) => {
  const $ = load(h);
  return $("h1,h2,h3,h4,h5,h6,p")
    .map((_, e) => $(e).text().replace(/\s+/g, " ").trim())
    .get()
    .filter(Boolean);
};
const images = (h) => {
  const $ = load(h);
  return [
    ...new Set(
      $("img")
        .map((_, e) => $(e).attr("src"))
        .get(),
    ),
  ];
};
const home = page("home-01"),
  hb = blocks(home.content.rendered),
  hi = images(home.content.rendered);
const slugs = [
  "premium-garment-care",
  "bridal-wedding-garment-care",
  "traditional-wear-care",
  "executive-wear-care",
  "daily-wear-care",
  "home-corporate-linen-care",
  "premium-curtain-care",
  "premium-carpet-cleaning",
];
const pairs = (b, start, count) =>
  Array.from({ length: count }, (_, i) => ({
    title: b[start + i * 2],
    text: b[start + i * 2 + 1],
  }));
const services = slugs.map((slug, i) => {
  const p = page(slug),
    b = blocks(p.content.rendered),
    im = images(p.content.rendered);
  if (b.length !== 38) throw new Error(slug + " unexpected blocks " + b.length);
  return {
    slug,
    title: hb[3 + i * 2],
    summary: hb[4 + i * 2],
    image: hi[i],
    hero: im[1],
    subtitle: b[1],
    intro: b[2],
    label: b[3],
    heading: b[4],
    categories: pairs(b, 5, 4).map((c, j) => ({ ...c, image: im[j + 2] })),
    concernHeading: b[13],
    concerns: pairs(b, 14, 6),
    processHeading: b[27],
    steps: pairs(b, 28, 4),
    ctaTitle: b[36],
    ctaText: b[37],
  };
});
const about = page("about-us");
const $home = load(home.content.rendered);
const faqs = $home(".accordion-item")
  .map((_, e) => ({
    question: $home(e).find(".accordion-item-title").text().trim(),
    answer: $home(e).find(".accordion-item-content").text().trim(),
  }))
  .get();
const rawHome = await fs.readFile(path.join(archive, "home.html"), "utf8");
const $raw = load(rawHome);
const socials = {
  instagram: $raw('a[href*="instagram.com"]').first().attr("href"),
  facebook: $raw('a[href*="facebook.com"]').first().attr("href"),
};
const articles = posts.map((p) => {
  const $ = load(p.content.rendered);
  const content = $("h1,h2,h3,h4,h5,h6,p,ul,ol,blockquote")
    .filter((_, e) => !$(e).parents("p,ul,ol,blockquote").length)
    .map((_, e) => {
      const tag = e.tagName.toLowerCase();
      if (tag === "ul" || tag === "ol")
        return {
          type: tag,
          items: $(e)
            .children("li")
            .map((_, li) => $(li).text().trim())
            .get(),
        };
      return { type: tag, text: $(e).text().replace(/\s+/g, " ").trim() };
    })
    .get()
    .filter((b) => b.text || b.items?.length);
  return {
    slug: p.slug,
    title: load(p.title.rendered).text(),
    date: p.date.slice(0, 10),
    image: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
    blocks: content,
    faqs: $(".accordion-item")
      .map((_, e) => ({
        question: $(e).find(".accordion-item-title").text().trim(),
        answer: $(e).find(".accordion-item-content").text().trim(),
      }))
      .get(),
    minutes: Math.max(
      1,
      Math.ceil(load(p.content.rendered).text().split(/\s+/).length / 220),
    ),
  };
});
const data = {
  home: {
    title: hb[0],
    intro: hb[1],
    brands: hi.slice(8, 22),
    equipment: hi.slice(22, 26),
    faqs,
  },
  services,
  about: {
    blocks: blocks(about.content.rendered),
    images: images(about.content.rendered),
  },
  articles,
  socials,
  source: "https://taerglaundry.com/",
  migratedAt: new Date().toISOString(),
};
let logo =
  "https://taerglaundry.com/wp-content/uploads/2026/05/TaerG-Laundry-PNG-e1787148317667.png";
data.logo = logo;
const urls = new Set();
function collect(v) {
  if (typeof v === "string" && /^https:.*\.(jpg|jpeg|png|webp)$/i.test(v))
    urls.add(v);
  else if (Array.isArray(v)) v.forEach(collect);
  else if (v && typeof v === "object") Object.values(v).forEach(collect);
}
collect(data);
const map = new Map();
let done = 0;
const tasks = [...urls];
async function worker() {
  for (;;) {
    const url = tasks.shift();
    if (!url) return;
    const name =
      path.basename(new URL(url).pathname).replace(/\.[^.]+$/, "") + ".webp";
    const local = "/images/" + name;
    const target = path.join("public", local);
    await fs.mkdir(path.dirname(target), { recursive: true });
    try {
      await fs.access(target);
    } catch {
      const response = await fetch(url);
      if (!response.ok) throw new Error(url + " " + response.status);
      const bytes = Buffer.from(await response.arrayBuffer());
      await sharp(bytes)
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(target);
    }
    map.set(url, local);
    console.log(++done + "/" + urls.size + " " + name);
  }
}
await Promise.all(Array.from({ length: 5 }, worker));
function replace(v) {
  if (typeof v === "string") return map.get(v) || v;
  if (Array.isArray(v)) return v.map(replace);
  if (v && typeof v === "object")
    return Object.fromEntries(
      Object.entries(v).map(([k, v]) => [k, replace(v)]),
    );
  return v;
}
await fs.writeFile(
  "src/lib/content.json",
  JSON.stringify(replace(data), null, 2).replaceAll("TAËRG", "TAERG"),
);
await fs.mkdir("public/fonts", { recursive: true });
for (const [family, file] of [
  ["DM+Sans:wght@400;500;600;700", "sans"],
  ["Cormorant+Garamond:wght@400", "serif"],
  ["Cormorant+Garamond:ital,wght@1,400", "serif-italic"],
]) {
  const css = await (
    await fetch(
      "https://fonts.googleapis.com/css2?family=" + family + "&display=swap",
      { headers: { "user-agent": "Mozilla/5.0" } },
    )
  ).text();
  const url = css.match(/url\(([^)]+)\)/)?.[1];
  if (url) {
    const r = await fetch(url);
    await fs.writeFile(
      "public/fonts/" + file + ".ttf",
      Buffer.from(await r.arrayBuffer()),
    );
  }
}
console.log(
  "Migrated",
  services.length,
  "services;",
  articles.length,
  "articles;",
  faqs.length,
  "FAQs;",
  map.size,
  "images",
);
