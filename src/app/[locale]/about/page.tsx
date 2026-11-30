import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { StatCounter } from "@/components/about/StatCounter";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/content/products";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const STATS = [
  { value: 15, suffix: "+", key: "years" as const },
  { value: 1150, suffix: "+", key: "projects" as const },
  { value: 600, suffix: "+", key: "customers" as const },
  { value: 8, suffix: "+", key: "partners" as const },
  { value: 5, suffix: "", key: "brands" as const },
  { value: 1, suffix: "", key: "hq" as const },
];

const AWARDS = [0, 1, 2, 3] as const;
const ORIGINS = [0, 1, 2, 3] as const;

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const cta = await getTranslations("cta");

  return (
    <article className="pb-24">
      {/* Cinematic stand-against hero */}
      <section className="relative isolate min-h-[min(88svh,46rem)] overflow-hidden bg-background pt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_55%)]"
        />
        <div
          aria-hidden
          className="product-stage__waves absolute inset-0 opacity-40"
        />
        <Container className="relative z-10 flex min-h-[min(70svh,38rem)] flex-col justify-end pb-16">
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
            {t("kicker")}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.92] tracking-tight text-foreground">
            {t("standTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
            {t("standLead")}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/where-to-buy" className={buttonClass("primary")}>
              {cta("whereToBuy")}
            </Link>
            <Link href="/partners" className={buttonClass("secondary")}>
              {cta("becomePartner")}
            </Link>
          </div>
        </Container>
      </section>

      {/* Animated counters */}
      <section className="border-y border-border bg-panel/40 py-14 md:py-16">
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {STATS.map((stat) => (
              <StatCounter
                key={stat.key}
                value={stat.value}
                suffix={stat.suffix}
                label={t(`stat_${stat.key}`)}
              />
            ))}
          </div>
        </Container>
      </section>

      <Container className="mt-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <SectionHeader as="h2" kicker={t("kicker")} title={t("title")} />
            <p className="mt-8 text-lg leading-relaxed text-text-secondary">
              {t("p1")}
            </p>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              {t("p2")}
            </p>
          </div>
          <div className="relative overflow-hidden border border-border bg-panel p-8">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_50%)]" />
            <p className="relative text-[11px] font-medium tracking-[0.2em] text-text-secondary uppercase">
              {t("foundedLabel")}
            </p>
            <p className="relative mt-3 font-display text-6xl tracking-tight text-foreground">
              {siteConfig.founded}
            </p>
            <p className="relative mt-6 text-sm leading-relaxed text-text-secondary">
              {t("partner")}
            </p>
          </div>
        </div>

        <p className="mt-12 max-w-3xl border-s-2 border-accent ps-6 text-xl leading-snug text-foreground">
          {t("profile")}
        </p>
      </Container>

      {/* Awards */}
      <Container className="mt-24">
        <SectionHeader title={t("awardsTitle")} lead={t("awardsLead")} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AWARDS.map((i) => (
            <li
              key={i}
              className="flex min-h-[11rem] flex-col justify-between border border-border bg-panel/50 p-6"
            >
              <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                {t(`awards.${i}.year`)}
              </p>
              <div>
                <h3 className="mt-6 font-display text-xl tracking-tight text-foreground">
                  {t(`awards.${i}.title`)}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {t(`awards.${i}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      {/* Company origins timeline */}
      <Container className="mt-24">
        <SectionHeader title={t("originsTitle")} lead={t("originsLead")} />
        <ol className="relative mt-12 space-y-0 border-s border-border ms-3">
          {ORIGINS.map((i, index) => (
            <li key={i} className="relative pb-12 ps-8 last:pb-0">
              <span
                aria-hidden
                className={cn(
                  "absolute start-0 top-1 size-2.5 -translate-x-[calc(50%+0.5px)] rounded-full bg-accent",
                )}
              />
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                {t(`origins.${i}.year`)}
              </p>
              <h3 className="mt-2 font-display text-2xl tracking-tight text-foreground">
                {t(`origins.${i}.title`)}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
                {t(`origins.${i}.body`)}
              </p>
              {index === ORIGINS.length - 1 ? null : null}
            </li>
          ))}
        </ol>
      </Container>

      <Container className="mt-20 grid gap-5 md:grid-cols-3">
        {(
          [
            ["visionTitle", "vision"],
            ["missionTitle", "mission"],
            ["valuesTitle", "valuesBody"],
          ] as const
        ).map(([titleKey, bodyKey]) => (
          <section
            key={titleKey}
            className="border border-border bg-panel/60 p-7"
          >
            <h2 className="font-display text-xl tracking-tight text-foreground">
              {t(titleKey)}
            </h2>
            {bodyKey === "valuesBody" ? (
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-text-secondary">
                <li>
                  <span className="font-medium text-foreground">
                    {t("serviceMinded")}.
                  </span>{" "}
                  {t("serviceMindedBody")}
                </li>
                <li>
                  <span className="font-medium text-foreground">
                    {t("innovative")}.
                  </span>{" "}
                  {t("innovativeBody")}
                </li>
                <li>
                  <span className="font-medium text-foreground">
                    {t("flexible")}.
                  </span>{" "}
                  {t("flexibleBody")}
                </li>
              </ul>
            ) : (
              <p className="mt-5 text-sm leading-relaxed text-text-secondary">
                {t(bodyKey)}
              </p>
            )}
          </section>
        ))}
      </Container>

      <Container className="mt-20 max-w-3xl">
        <SectionHeader title={t("whyTitle")} lead={t("why")} />
      </Container>

      <Container id="projects" className="mt-20 scroll-mt-28">
        <SectionHeader title={t("projects")} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden border border-border bg-panel/50 transition hover:border-accent/30"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-background">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <p className="absolute bottom-4 start-4 text-[11px] font-medium tracking-[0.18em] text-accent uppercase">
                  {project.system}
                </p>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl tracking-tight text-foreground">
                  {t(`project_${project.id}`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {t(`project_${project.id}_body`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </article>
  );
}
