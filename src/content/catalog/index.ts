import { brands, getBrand } from "./brands";
import { ajaxCategories, ajaxProducts } from "./ajax";
import { partnerCategories, partnerProducts } from "./partners-catalog";
import type { BrandId, CatalogCategory, CatalogProduct } from "./types";

export * from "./types";
export { brands, getBrand };

export const allCategories: CatalogCategory[] = [
  ...ajaxCategories,
  ...partnerCategories,
];

export const allProducts: CatalogProduct[] = [
  ...ajaxProducts,
  ...partnerProducts,
];

export function getCategoriesByBrand(brandId: BrandId) {
  return allCategories.filter((c) => c.brandId === brandId);
}

export function getProductsByBrand(brandId: BrandId) {
  return allProducts.filter((p) => p.brandId === brandId);
}

export function getProductsByCategory(brandId: BrandId, categoryId: string) {
  return allProducts.filter(
    (p) => p.brandId === brandId && p.categoryId === categoryId,
  );
}

export function getProduct(brandId: string, slug: string) {
  return allProducts.find((p) => p.brandId === brandId && p.slug === slug);
}

export function getProductPath(product: CatalogProduct) {
  return `/products/${product.brandId}/${product.slug}`;
}

/** Map old /products/{id} → new brand/slug path */
export function resolveLegacyProductId(id: string): string | null {
  const hit = allProducts.find((p) => p.legacyId === id);
  if (!hit) return null;
  return getProductPath(hit);
}

export function getHubProducts() {
  return ajaxProducts.filter((p) => p.categoryId === "hubs");
}

export function isBrandId(value: string): value is BrandId {
  return brands.some((b) => b.id === value);
}
