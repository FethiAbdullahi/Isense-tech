import { getTranslations, setRequestLocale } from "next-intl/server";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";
import { brands } from "@/content/catalog";

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("products");
  const cta = await getTranslations("cta");
  const catalog = await getTranslations("catalog");

  return (
    <article className="pb-28 pt-28">
      <Container>
        <BackLink href="/" label={cta("backHome")} />
        <div className="mt-8 max-w-3xl">
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            {t("kicker")}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.5rem,7vw,4.75rem)] leading-[0.92] tracking-tight text-foreground">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
            {t("lead")}
          </p>
          <p className="mt-3 max-w-xl text-sm text-text-secondary">
            {catalog("brandsLead", {
              brands: brands.map((b) => b.name).join(", "),
            })}
          </p>
        </div>
        <CatalogExplorer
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
