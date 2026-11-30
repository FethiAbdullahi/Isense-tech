import type { CatalogCategory, CatalogProduct } from "./types";

export const partnerCategories: CatalogCategory[] = [
  {
    id: "access",
    brandId: "suprema",
    name: "Access control",
    description: "Readers, controllers, and biometrics.",
  },
  {
    id: "attendance",
    brandId: "suprema",
    name: "Time attendance",
    description: "Fingerprint and face terminals.",
  },
  {
    id: "metal",
    brandId: "ceia",
    name: "Metal detection",
    description: "Walk-through and handheld detectors.",
  },
  {
    id: "inspection",
    brandId: "ceia",
    name: "X-ray inspection",
    description: "Luggage and parcel screening.",
  },
  {
    id: "cameras",
    brandId: "sunell",
    name: "IP cameras",
    description: "Dome, bullet, and PTZ.",
  },
  {
    id: "recording",
    brandId: "sunell",
    name: "Recording",
    description: "NVR and hybrid storage.",
  },
  {
    id: "software",
    brandId: "unif1ed",
    name: "Workforce SaaS",
    description: "Attendance and payroll for Ethiopia.",
  },
];

export const partnerProducts: CatalogProduct[] = [
  {
    slug: "biometric-access",
    brandId: "suprema",
    categoryId: "access",
    name: "Biometric access control",
    summary:
      "Card, PIN, fingerprint, and face readers — single door to enterprise multi-door sites.",
    image: "/products/access.jpg",
    legacyId: "access",
    featureBars: [
      { label: "Credentials", value: "Multi-factor", level: 90 },
      { label: "Scale", value: "Enterprise doors", level: 85 },
    ],
    specs: [
      { k: "Credentials", v: "Card, PIN, fingerprint, face" },
      { k: "Doors", v: "Single door to enterprise multi-door" },
      { k: "Integration", v: "Time attendance, CCTV, HR software" },
      { k: "Hardware", v: "Readers, controllers, locks, turnstiles" },
    ],
  },
  {
    slug: "time-attendance",
    brandId: "suprema",
    categoryId: "attendance",
    name: "Time & attendance terminals",
    summary:
      "Fingerprint and face terminals feeding Unif1ed HRM or device-native reports.",
    image: "/products/attendance.jpg",
    legacyId: "attendance",
    featureBars: [
      { label: "Biometrics", value: "Face + fingerprint", level: 92 },
      { label: "Capacity", value: "Unlimited via Unif1ed", level: 95 },
    ],
    specs: [
      { k: "Biometrics", v: "Fingerprint, face, card, PIN" },
      { k: "Software", v: "Unif1ed HRM SaaS or device-native" },
      { k: "Reports", v: "Live attendance and job costing" },
    ],
  },
  {
    slug: "wtmd",
    brandId: "ceia",
    categoryId: "metal",
    name: "Walk-through metal detector",
    summary:
      "Multi-zone programmable WTMD for embassies, government, airports, and events.",
    image: "/products/metal.jpg",
    legacyId: "metal",
    featureBars: [
      { label: "Zones", value: "Multi-zone", level: 90 },
      { label: "Sites", value: "Critical infrastructure", level: 95 },
    ],
    specs: [
      { k: "Form", v: "Walk-through and handheld" },
      { k: "Sensitivity", v: "Multi-zone programmable" },
      { k: "Projects", v: "Presidential office WTMD, CDC X-ray" },
    ],
    highlights: ["Embassy grade", "Event ready"],
  },
  {
    slug: "xray",
    brandId: "ceia",
    categoryId: "inspection",
    name: "X-ray inspection systems",
    summary: "Luggage and parcel X-ray for high-security screening lanes.",
    image: "/products/metal.jpg",
    featureBars: [
      { label: "Throughput", value: "Lane ready", level: 80 },
      { label: "Imaging", value: "Dual energy class", level: 85 },
    ],
    specs: [
      { k: "Use", v: "Luggage / parcel" },
      { k: "Sites", v: "Airports, embassies, government" },
    ],
  },
  {
    slug: "dome",
    brandId: "sunell",
    categoryId: "cameras",
    name: "IP dome camera",
    summary: "Indoor/outdoor dome up to 4K with IR night vision and IK10 housing options.",
    image: "/products/dome.jpg",
    legacyId: "dome",
    featureBars: [
      { label: "Resolution", value: "Up to 4K", level: 90 },
      { label: "Housing", value: "IP67 / IK10", level: 88 },
    ],
    specs: [
      { k: "Form", v: "Indoor / outdoor dome" },
      { k: "Resolution", v: "Up to 4K" },
      { k: "Night vision", v: "IR LEDs to 15 m" },
      { k: "Rating", v: "IP67 and IK10 housing" },
    ],
  },
  {
    slug: "bullet",
    brandId: "sunell",
    categoryId: "cameras",
    name: "IP bullet camera",
    summary: "Long-range bullet for yards, parking, and perimeters.",
    image: "/products/bullet.jpg",
    legacyId: "bullet",
    featureBars: [
      { label: "IR range", value: "Up to 30 m", level: 82 },
      { label: "Mount", value: "Wall / pole / corner", level: 75 },
    ],
    specs: [
      { k: "Form", v: "Bullet camera" },
      { k: "Resolution", v: "Up to 4K" },
      { k: "Night vision", v: "IR LEDs to 30 m" },
    ],
  },
  {
    slug: "ptz",
    brandId: "sunell",
    categoryId: "cameras",
    name: "PTZ camera",
    summary: "Pan-tilt-zoom with optical zoom, presets, and auto-tracking.",
    image: "/products/ptz.jpg",
    legacyId: "ptz",
    featureBars: [
      { label: "Coverage", value: "360° pan", level: 95 },
      { label: "ID range", value: "Out to 40 m", level: 80 },
    ],
    specs: [
      { k: "Form", v: "Pan-tilt-zoom" },
      { k: "Coverage", v: "360° pan with optical zoom" },
      { k: "Presets", v: "Guard tours and auto-tracking" },
    ],
  },
  {
    slug: "cctv-hybrid",
    brandId: "sunell",
    categoryId: "cameras",
    name: "IP / analog hybrid CCTV",
    summary: "Hybrid CCTV designs for brownfield sites upgrading to IP.",
    image: "/products/cctv.jpg",
    legacyId: "cctv",
    featureBars: [
      { label: "Analytics", value: "Motion / line crossing", level: 78 },
      { label: "Storage", value: "NVR / VMS RAID", level: 85 },
    ],
    specs: [
      { k: "Type", v: "IP / analog hybrid CCTV" },
      { k: "Resolution", v: "Up to 4K network cameras" },
      { k: "Storage", v: "NVR / VMS with RAID options" },
    ],
  },
  {
    slug: "nvr",
    brandId: "sunell",
    categoryId: "recording",
    name: "Network video recorder",
    summary: "8–64 channel NVR with RAID-ready bays and HDMI for command centres.",
    image: "/products/nvr.jpg",
    legacyId: "nvr",
    featureBars: [
      { label: "Channels", value: "8–64", level: 88 },
      { label: "RAID", value: "Ready", level: 80 },
    ],
    specs: [
      { k: "Channels", v: "8, 16, 32, or 64" },
      { k: "Storage", v: "RAID-ready drive bays" },
      { k: "Output", v: "HDMI for command centres" },
    ],
  },
  {
    slug: "hrm",
    brandId: "unif1ed",
    categoryId: "software",
    name: "Unif1ed HRM",
    summary:
      "In-house SaaS unifying attendance devices and Ethiopian payroll rules — unlimited employees and shifts.",
    image: "/products/hrm.jpg",
    legacyId: "hrm",
    featureBars: [
      { label: "Modules", value: "Attendance + payroll", level: 95 },
      { label: "Localisation", value: "ET tax & pension", level: 98 },
      { label: "Scale", value: "Unlimited staff", level: 100 },
    ],
    specs: [
      { k: "Product", v: "Unif1ed HRM — in-house SaaS" },
      { k: "Purpose", v: "Unify devices from multiple manufacturers" },
      { k: "Modules", v: "Time & attendance + payroll" },
      { k: "Localisation", v: "Ethiopian income tax and pension rules" },
    ],
    highlights: ["Built in Ethiopia", "Multi-vendor devices"],
  },
];
