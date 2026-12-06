import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CompatMatrix } from "@/components/catalog/CompatMatrix";
import { ProductActionSidebar } from "@/components/catalog/ProductActionSidebar";
import { SpecBars } from "@/components/catalog/SpecBars";
import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";
import { ProductStage } from "@/components/ui/ProductStage";
import { ProductJsonLd } from "@/components/seo/JsonLd";
import {
  allProducts,
  getBrand,
  getCategoriesByBrand,
  getProduct,
  isBrandId,
} from "@/content/catalog";

function youtubeEmbed(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${u.pathname.replace("/", "")}`;
    }
    const id = u.searchParams.get("v");
    if (id) return `https://www.youtube.com/embed/${id}`;
  } catch {
    /* ignore */
  }
  return null;
}

export function generateStaticParams() {
  return allProducts.map((product) => ({
    brand: product.brandId,
    slug: product.slug,
  }));
}

export default async function CatalogProductPage({
  params,
}: {
  params: Promise<{ locale: string; brand: string; slug: string }>;
}) {
  const { locale, brand: brandParam, slug } = await params;
  setRequestLocale(locale);

  if (!isBrandId(brandParam)) notFound();
  const product = getProduct(brandParam, slug);
  const brand = getBrand(brandParam);
  if (!product || !brand) notFound();

  const t = await getTranslations("products");
  const specs = await getTranslations("specs");
  const cta = await getTranslations("cta");
  const catalog = await getTranslations("catalog");
  const home = await getTranslations("home");

  const isHrm = product.brandId === "unif1ed" && product.slug === "hrm";
  const category = getCategoriesByBrand(brand.id).find(
    (c) => c.id === product.categoryId,
  );
  const heroSrc = product.heroImage || product.image;
  const isAjaxHero = brand.id === "ajax";
  const embeds = (product.videoUrls ?? [])
    .map(youtubeEmbed)
    .filter((v): v is string => Boolean(v));

  return (
    <article className="pb-24">
      <ProductJsonLd
        name={product.name}
        description={product.summary}
        image={product.image}
      />

      {/* Exact Ajax hero composition (wavy basin baked into CDN art) */}
      <section className="relative isolate min-h-[min(78svh,44rem)] overflow-hidden pt-20">
        <ProductStage
          src={heroSrc}
          alt={product.name}
          variant={isAjaxHero ? "native" : "staged"}
          fit="cover"
          className="absolute inset-0 h-full w-full min-h-[min(78svh,44rem)]"
          imgClassName={
            isAjaxHero
              ? "object-[70%_center] md:object-center"
              : undefined
          }
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,color-mix(in_srgb,var(--background)_88%,transparent)_0%,color-mix(in_srgb,var(--background)_55%,transparent)_38%,transparent_68%)] md:bg-[linear-gradient(100deg,color-mix(in_srgb,var(--background)_82%,transparent)_0%,color-mix(in_srgb,var(--background)_35%,transparent)_42%,transparent_70%)]" />

        <Container className="relative z-10 flex min-h-[min(78svh,44rem)] flex-col justify-end pb-12 pt-28">
          <BackLink href={`/products/${brand.id}`} label={cta("back")} />
          <div className="mt-8 max-w-xl">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              {brand.name}
              {category ? ` · ${category.name}` : ""}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] tracking-tight text-foreground">
              {product.name}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary md:text-base">
              {product.summary}
            </p>
            {product.highlights?.length ? (
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                {product.highlights.slice(0, 6).map((h) => (
                  <li
                    key={h}
                    className="max-w-full font-mono text-[11px] tracking-[0.08em] text-text-secondary uppercase before:me-2 before:inline-block before:h-1.5 before:w-1.5 before:bg-accent before:content-['']"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
            {product.manualUrl ? (
              <a
                href={product.manualUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex font-mono text-[11px] tracking-[0.16em] text-accent uppercase transition hover:opacity-80"
              >
                User manual
              </a>
            ) : null}
          </div>
        </Container>
      </section>

      <Container className="mt-12">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
          <div>
            {product.featureBars?.length ? (
              <section>
                <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                      {catalog("instruments")}
                    </p>
                    <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground">
                      {catalog("capabilityBars")}
                    </h2>
                  </div>
                </div>
                <div className="mt-8 max-w-2xl">
                  <SpecBars bars={product.featureBars} />
                </div>
              </section>
            ) : null}

            {product.gallery && product.gallery.length > 0 ? (
              <section className="mt-14">
                <div className="border-b border-border pb-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                    {catalog("gallery")}
                  </p>
                  <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground">
                    {catalog("productVisuals")}
                  </h2>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {product.gallery.map((src) => (
                    <li
                      key={src}
                      className="relative aspect-[16/10] overflow-hidden border border-border"
                    >
                      <ProductStage
                        src={src}
                        variant="native"
                        className="absolute inset-0 min-h-0"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {embeds.length > 0 ? (
              <section className="mt-14">
                <div className="border-b border-border pb-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                    {catalog("video")}
                  </p>
                  <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground">
                    {catalog("seeInAction")}
                  </h2>
                </div>
                <ul className="mt-6 grid gap-5">
                  {embeds.map((src) => (
                    <li
                      key={src}
                      className="overflow-hidden border border-border bg-panel"
                    >
                      <div className="relative aspect-video">
                        <iframe
                          src={src}
                          title={`${product.name} video`}
                          className="absolute inset-0 h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {product.sections && product.sections.length > 0 ? (
              <section className="mt-14 space-y-10">
                <div className="border-b border-border pb-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                    {catalog("details")}
                  </p>
                  <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground">
                    {catalog("whyItMatters")}
                  </h2>
                </div>
                {product.sections.map((section) => (
                  <div key={section.title} className="max-w-3xl">
                    <h3 className="font-display text-2xl tracking-tight text-foreground">
                      {section.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary md:text-base">
                      {section.body}
                    </p>
                  </div>
                ))}
              </section>
            ) : null}

            {isHrm ? (
              <div className="mt-14 space-y-4 border-t border-border pt-10 text-text-secondary leading-relaxed">
                <p>{t("hrmLong")}</p>
                <h2 className="font-display text-2xl text-foreground">
                  {t("hrmAttendance")}
                </h2>
                <p>{t("hrmAttendanceBody")}</p>
                <h2 className="font-display text-2xl text-foreground">
                  {t("hrmPayroll")}
                </h2>
                <p>{t("hrmPayrollBody")}</p>
              </div>
            ) : null}

            <section className="mt-14">
              <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-text-secondary uppercase">
                    {catalog("datasheet")}
                  </p>
                  <h2 className="mt-2 font-display text-3xl tracking-tight text-foreground">
                    {specs("title")}
                  </h2>
                </div>
              </div>
              <dl className="mt-2">
                {product.specs.map((row, i) => (
                  <div
                    key={`${row.k}-${i}`}
                    className="grid grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] gap-4 border-b border-border py-4 md:grid-cols-[12rem_minmax(0,1fr)]"
                  >
                    <dt className="font-mono text-[11px] tracking-[0.12em] text-text-secondary uppercase">
                      <span className="me-2 text-accent/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {row.k}
                    </dt>
                    <dd className="text-sm leading-relaxed text-foreground md:text-base">
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <CompatMatrix product={product} title={catalog("compatibility")} />
          </div>

          <ProductActionSidebar
            product={product}
            brand={brand}
            quoteLabel={catalog("requestQuote")}
            coverageLabel={home("designCoverage")}
            contactLabel={cta("getInTouch")}
            suppliedLabel={catalog("suppliedBy")}
            officialLabel={catalog("officialSpecs")}
            whereToBuyLabel={cta("whereToBuy")}
            becomePartnerLabel={cta("becomePartner")}
          />
        </div>
      </Container>
    </article>
  );
}
