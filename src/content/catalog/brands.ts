import type { CatalogBrand } from "./types";

export const brands: CatalogBrand[] = [
  {
    id: "ajax",
    name: "Ajax Systems",
    tagline: "Wireless intrusion, video, fire, and automation — one app.",
    logo: "/partners/ajax.png",
    href: "https://ajax.systems/",
    flagship: true,
  },
  {
    id: "suprema",
    name: "Suprema",
    tagline: "Biometrics, access control, and time attendance.",
    logo: "/partners/suprema.png",
    href: "https://www.supremainc.com/en/",
  },
  {
    id: "ceia",
    name: "CEIA",
    tagline: "Walk-through metal detection and inspection systems.",
    logo: "/partners/ceia.png",
    href: "https://www.ceia.net/",
  },
  {
    id: "sunell",
    name: "Sunell",
    tagline: "IP video surveillance — dome, bullet, PTZ, and NVR.",
    logo: "/partners/sunell.png",
    href: "https://www.sunellsecurity.com/",
  },
  {
    id: "unif1ed",
    name: "Unif1ed HRM",
    tagline: "Ethiopian workforce SaaS — attendance and payroll.",
    logo: "/logo-full.png",
    href: "/products/unif1ed/hrm",
  },
];

export function getBrand(id: string) {
  return brands.find((b) => b.id === id);
}
