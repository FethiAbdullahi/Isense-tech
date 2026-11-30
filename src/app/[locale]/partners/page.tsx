import { getTranslations, setRequestLocale } from "next-intl/server";
import { PartnerHub } from "@/components/partners/PartnerHub";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("partnersPage");
  return pageMetadata({
    title: t("title"),
    description: t("lead"),
    path: "/partners",
  });
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("partnersPage");

  return (
    <section className="pb-28 pt-28">
      <Container>
        <PartnerHub
          labels={{
            kicker: t("kicker"),
            title: t("title"),
            lead: t("lead"),
            cta: t("cta"),
            existing: t("existing"),
            nav: {
              overview: t("nav.overview"),
              benefits: t("nav.benefits"),
              academy: t("nav.academy"),
              tools: t("nav.tools"),
              support: t("nav.support"),
              apply: t("nav.apply"),
            },
            overviewTitle: t("overviewTitle"),
            overviewBody: t("overviewBody"),
            benefitItems: [0, 1, 2, 3].map((i) => ({
              title: t(`benefits.${i}.title`),
              body: t(`benefits.${i}.body`),
            })),
            academyTitle: t("academyTitle"),
            academyBody: t("academyBody"),
            toolsTitle: t("toolsTitle"),
            toolItems: [0, 1, 2, 3].map((i) => ({
              title: t(`tools.${i}.title`),
              body: t(`tools.${i}.body`),
            })),
            supportTitle: t("supportTitle"),
            supportBody: t("supportBody"),
            applyTitle: t("applyTitle"),
            applyLead: t("applyLead"),
            applyName: t("applyName"),
            applyCompany: t("applyCompany"),
            applyEmail: t("applyEmail"),
            applyPhone: t("applyPhone"),
            applyRole: t("applyRole"),
            applySubmit: t("applySubmit"),
            applySent: t("applySent"),
          }}
        />
      </Container>
    </section>
  );
}
