import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";
import {
  brands,
  getBrand,
  isBrandId,
  resolveLegacyProductId,
} from "@/content/catalog";

export function generateStaticParams() {
  return brands.map((brand) => ({ brand: brand.id }));
}

export default async function BrandProductsPage({
  params,
}: {
  params: Promise<{ locale: string; brand: string }>;
}) {
  const { locale, brand: brandParam } = await params;
  setRequestLocale(locale);

  if (!isBrandId(brandParam)) {
    const legacy = resolveLegacyProductId(brandParam);
    if (legacy) redirect(legacy);
    notFound();
  }

  const brand = getBrand(brandParam)!;
  const cta = await getTranslations("cta");
  const catalog = await getTranslations("catalog");

  return (
    <article className="pb-28 pt-28">
      <Container>
        <BackLink href="/products" label={cta("viewProducts")} />
        <div className="mt-8 max-w-3xl">
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            {brand.flagship ? catalog("flagship") : catalog("brandLine")}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.92] tracking-tight text-foreground">
            {brand.name}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
            {brand.tagline}
          </p>
        </div>
        <CatalogExplorer
          initialBrand={brand.id}
          searchPlaceholder={catalog("search")}
          allCategoriesLabel={catalog("allCategories")}
          compareLabel={catalog("compare")}
          clearLabel={catalog("clear")}
          addCompareLabel={catalog("addCompare")}
          inCompareLabel={catalog("inCompare")}
          flagshipLabel={catalog("flagship")}
          brandLineLabel={catalog("brandLine")}
          productsLabel={catalog("categories")}
        />
      </Container>
    </article>
  );
}
