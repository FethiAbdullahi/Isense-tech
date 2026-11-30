#!/usr/bin/env node
/**
 * Download Ajax XL hero compositions (device + wavy basin baked in)
 * into public/products/ajax/{slug}.jpg and {slug}-hero.jpg.
 */
import { mkdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public/products/ajax");

const PRODUCTS = [
  {
    slug: "starterkit-4g",
    page: "https://ajax.systems/products/starterkit/",
    image:
      "https://ajax.systems/cdn/upload/starterkit_xl_73efa88f9a@2.jpg?1786031569",
  },
  {
    slug: "hub-2-4g",
    page: "https://ajax.systems/products/hub-2/",
    image:
      "https://ajax.systems/cdn/upload/hub_rex_xl_b80f39482d@2.jpg?1785497987",
  },
  {
    slug: "hub-2-plus",
    page: "https://ajax.systems/products/hub2-plus/",
    image:
      "https://ajax.systems/cdn/upload/hub_rex_xl_b80f39482d@2.jpg?1785497987",
  },
  {
    slug: "rex-2",
    page: "https://ajax.systems/products/rex-2/",
    image:
      "https://ajax.systems/cdn/upload/hub_rex_xl_b80f39482d@2.jpg?1785497987",
  },
  {
    slug: "motionprotect",
    page: "https://ajax.systems/products/motionprotect/",
    image: "https://ajax.systems/cdn/upload/mp_xl_93d1779d25@2.jpg?1786029482",
  },
  {
    slug: "motioncam",
    page: "https://ajax.systems/products/motioncam/",
    image:
      "https://ajax.systems/cdn/upload/mc_j_xl_c08a42c711@2.jpg?1721123433",
  },
  {
    slug: "doorprotect",
    page: "https://ajax.systems/products/doorprotect/",
    image:
      "https://ajax.systems/cdn/upload/dp_p_j_xl_e9a5f9a640@2.jpg?1785340325",
  },
  {
    slug: "glassprotect",
    page: "https://ajax.systems/products/glassprotect/",
    image: "https://ajax.systems/cdn/upload/gp_xl_c10c062964@2.jpg?1785496067",
  },
  {
    slug: "motionprotect-outdoor",
    page: "https://ajax.systems/products/motionprotect-outdoor/",
    image:
      "https://ajax.systems/cdn/upload/motion_protect_outdoor_xl_db42296798@2.jpg?1764855336",
  },
  {
    slug: "keypad",
    page: "https://ajax.systems/products/keypad/",
    image:
      "https://ajax.systems/cdn/upload/key_pad_xl_ecd0251cc6@2.jpg?1785501942",
  },
  {
    slug: "spacecontrol",
    page: "https://ajax.systems/products/spacecontrol/",
    image:
      "https://ajax.systems/cdn/upload/space_control_xl_2254dcaa6f@2.jpg?1785143619",
  },
  {
    slug: "homesiren",
    page: "https://ajax.systems/products/homesiren/",
    image: "https://ajax.systems/cdn/upload/hs_xl_d160db8f32@2.jpg?1785496962",
  },
  {
    slug: "streetsiren",
    page: "https://ajax.systems/products/streetsiren/",
    image:
      "https://ajax.systems/cdn/upload/ss_j_xl_67bf5a0236@2.jpg?1733488946",
  },
  {
    slug: "turretcam",
    page: "https://ajax.systems/products/turretcam/",
    image:
      "https://ajax.systems/cdn/upload/turretcam_xl_2edaf4e650@2.jpg?1696927331",
  },
  {
    slug: "bulletcam",
    page: "https://ajax.systems/products/bulletcam/",
    image:
      "https://ajax.systems/cdn/upload/bulletcam_xl_dd67824e04@2.jpg?1697803848",
  },
  {
    slug: "nvr",
    page: "https://ajax.systems/products/nvr/",
    image:
      "https://ajax.systems/cdn/upload/nvr_xl_3411bdc685@2.jpg?1697102882",
  },
  {
    slug: "fireprotect-2",
    page: "https://ajax.systems/products/fireprotect-2-smoke-heat/",
    image:
      "https://ajax.systems/cdn/upload/fireprotect2_heat_smoke_xl_e047d54b3f@2.jpg?1777291398",
  },
];

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "image/*" },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const mapping = {};
  for (const product of PRODUCTS) {
    const dest = path.join(OUT_DIR, `${product.slug}.jpg`);
    const hero = path.join(OUT_DIR, `${product.slug}-hero.jpg`);
    try {
      const size = await download(product.image, dest);
      await copyFile(dest, hero);
      mapping[product.slug] = {
        image: `/products/ajax/${product.slug}.jpg`,
        heroImage: `/products/ajax/${product.slug}-hero.jpg`,
        sourceUrl: product.page,
        cdnHeroUrl: product.image,
        bytes: size,
      };
      console.log(`OK ${product.slug} (${size} bytes)`);
    } catch (err) {
      console.error(`FAIL ${product.slug}:`, err.message);
    }
  }
  await writeFile(
    path.join(OUT_DIR, "manifest.json"),
    JSON.stringify({ downloadedAt: new Date().toISOString(), mapping }, null, 2),
  );
  console.log("Wrote manifest.json");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
