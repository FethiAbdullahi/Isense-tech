#!/usr/bin/env node
/**
 * Scrape Ajax product pages for title/summary/og:image, download images,
 * and write src/content/catalog/ajax.scraped.json for merge into ajax.ts.
 *
 * Usage: npm run scrape:ajax
 */
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_JSON = path.join(ROOT, "src/content/catalog/ajax.scraped.json");
const IMG_DIR = path.join(ROOT, "public/products/ajax");

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

/** Our catalog slugs → official Ajax product paths */
const PRODUCTS = [
  { slug: "starterkit-4g", path: "/products/starterkit/" },
  { slug: "hub-2-4g", path: "/products/hub-2/" },
  { slug: "hub-2-plus", path: "/products/hub2-plus/" },
  { slug: "rex-2", path: "/products/rex-2/" },
  { slug: "motionprotect", path: "/products/motionprotect/" },
  { slug: "motioncam", path: "/products/motioncam/" },
  { slug: "doorprotect", path: "/products/doorprotect/" },
  { slug: "glassprotect", path: "/products/glassprotect/" },
  { slug: "motionprotect-outdoor", path: "/products/motionprotect-outdoor/" },
  { slug: "keypad", path: "/products/keypad/" },
  { slug: "spacecontrol", path: "/products/spacecontrol/" },
  { slug: "homesiren", path: "/products/homesiren/" },
  { slug: "streetsiren", path: "/products/streetsiren/" },
  { slug: "turretcam", path: "/products/turretcam/" },
  { slug: "bulletcam", path: "/products/bulletcam/" },
  { slug: "nvr", path: "/products/nvr/" },
  { slug: "fireprotect-2", path: "/products/fireprotect-2-smoke-heat/" },
];

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "text/html" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

function pickMeta(html, property) {
  const re = new RegExp(
    `<meta[^>]+property=["']${property}["'][^>]+content=["']([^"']+)["']`,
    "i",
  );
  const alt = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${property}["']`,
    "i",
  );
  return html.match(re)?.[1] || html.match(alt)?.[1] || null;
}

function pickTitle(html) {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
  if (h1) return h1.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  return pickMeta(html, "og:title");
}

async function downloadImage(url, dest) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "image/*" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

async function main() {
  await mkdir(IMG_DIR, { recursive: true });
  const products = [];

  for (const item of PRODUCTS) {
    const pageUrl = `https://ajax.systems${item.path}`;
    console.log(`Fetching ${pageUrl}`);
    try {
      const html = await fetchText(pageUrl);
      const title = pickTitle(html);
      const description = pickMeta(html, "og:description");
      const ogImage = pickMeta(html, "og:image");
      let localImage = null;
      if (ogImage) {
        const dest = path.join(IMG_DIR, `${item.slug}.jpg`);
        const bytes = await downloadImage(ogImage.split("?")[0] === ogImage ? ogImage : ogImage, dest);
        localImage = `/products/ajax/${item.slug}.jpg`;
        console.log(`  image ${bytes} bytes → ${localImage}`);
      }
      products.push({
        slug: item.slug,
        name: title,
        summary: description,
        sourceUrl: pageUrl,
        remoteImage: ogImage,
        image: localImage,
      });
    } catch (err) {
      console.error(`  FAIL ${item.slug}:`, err.message);
      products.push({ slug: item.slug, error: String(err.message) });
    }
  }

  const payload = {
    scrapedAt: new Date().toISOString(),
    source: "https://ajax.systems/",
    count: products.filter((p) => p.image).length,
    products,
  };
  await writeFile(OUT_JSON, JSON.stringify(payload, null, 2), "utf8");
  console.log(`Wrote ${OUT_JSON}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
