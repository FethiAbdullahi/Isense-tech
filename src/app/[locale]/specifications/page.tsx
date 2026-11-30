import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { allProducts, getBrand, getProductPath } from "@/content/catalog";

export default async function SpecificationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("specs");

  return (
    <article className="pb-24 pt-28">
      <Container className="max-w-4xl">
        <SectionHeader as="h1" kicker={t("kicker")} title={t("title")} lead={t("lead")} />
        <div className="mt-14 space-y-14">
          {allProducts.map((product) => {
            const brand = getBrand(product.brandId);
            return (
              <section key={`${product.brandId}-${product.slug}`} id={product.slug}>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                      {brand?.name}
                    </p>
                    <h2 className="mt-1 font-display text-2xl">{product.name}</h2>
                  </div>
                  <Link
                    href={getProductPath(product)}
                    className="shrink-0 text-sm text-accent hover:underline"
                  >
                    {product.slug}
                  </Link>
                </div>
                <table className="mt-4 w-full text-sm">
                  <tbody>
                    {product.specs.map((row) => (
                      <tr key={row.k} className="border-b border-border">
                        <td className="w-1/3 py-3 text-foreground">{row.k}</td>
                        <td className="py-3 text-text-secondary">{row.v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            );
          })}
        </div>
      </Container>
    </article>
  );
}
