export type BrandId = "ajax" | "suprema" | "ceia" | "sunell" | "unif1ed";

export type CatalogSpec = { k: string; v: string };

export type FeatureBar = {
  label: string;
  /** Display value, e.g. "2000 m" */
  value: string;
  /** 0–100 for the bar fill */
  level: number;
};

export type CatalogSection = {
  title: string;
  body: string;
};

export type CatalogProduct = {
  slug: string;
  brandId: BrandId;
  categoryId: string;
  name: string;
  summary: string;
  image: string;
  /** Full-bleed Ajax hero (often same as image when wavy bg is baked in) */
  heroImage?: string;
  gallery?: string[];
  /** YouTube / Vimeo URLs from manufacturer page */
  videoUrls?: string[];
  specs: CatalogSpec[];
  featureBars?: FeatureBar[];
  highlights?: string[];
  /** Narrative sections scraped from manufacturer page */
  sections?: CatalogSection[];
  /** Ajax hub slugs this device works with */
  compatHubIds?: string[];
  manualUrl?: string;
  sourceUrl?: string;
  /** Legacy /products/{id} path */
  legacyId?: string;
};

export type CatalogCategory = {
  id: string;
  brandId: BrandId;
  name: string;
  description?: string;
};

export type CatalogBrand = {
  id: BrandId;
  name: string;
  tagline: string;
  logo: string;
  href: string;
  flagship?: boolean;
};
