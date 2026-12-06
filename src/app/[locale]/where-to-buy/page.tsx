import { getTranslations, setRequestLocale } from "next-intl/server";
import { WhereToBuyFlow } from "@/components/buy/WhereToBuyFlow";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("whereToBuy");
  return pageMetadata({
    title: t("title"),
    description: t("lead"),
    path: "/where-to-buy",
  });
}

export default async function WhereToBuyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("whereToBuy");

  return (
    <section className="pb-28 pt-28">
      <Container>
        <WhereToBuyFlow
          labels={{
            banner: t("banner"),
            becomePartner: t("becomePartner"),
            title: t("title"),
            lead: t("lead"),
            customerTitle: t("customerTitle"),
            firstTimeTitle: t("firstTimeTitle"),
            firstTimeBody: t("firstTimeBody"),
            existingTitle: t("existingTitle"),
            existingBody: t("existingBody"),
            typeTitle: t("typeTitle"),
            types: {
              quotation: {
                title: t("types.quotation.title"),
                body: t("types.quotation.body"),
              },
              survey: {
                title: t("types.survey.title"),
                body: t("types.survey.body"),
              },
              installation: {
                title: t("types.installation.title"),
                body: t("types.installation.body"),
              },
              support: {
                title: t("types.support.title"),
                body: t("types.support.body"),
              },
              training: {
                title: t("types.training.title"),
                body: t("types.training.body"),
              },
              coverage: {
                title: t("types.coverage.title"),
                body: t("types.coverage.body"),
              },
              wholesale: {
                title: t("types.wholesale.title"),
                body: t("types.wholesale.body"),
              },
              other: {
                title: t("types.other.title"),
                body: t("types.other.body"),
              },
            },
            formTitle: t("formTitle"),
            formLead: t("formLead"),
            name: t("name"),
            phone: t("phone"),
            email: t("email"),
            message: t("message"),
            messagePlaceholder: t("messagePlaceholder"),
            submit: t("submit"),
            sending: t("sending"),
            sent: t("sent"),
            error: t("error"),
            officeTitle: t("officeTitle"),
            officeLead: t("officeLead"),
            hours: t("hours"),
            call: t("call"),
            whatsapp: t("whatsapp"),
            openMap: t("openMap"),
            servicesTitle: t("servicesTitle"),
            serviceSales: t("serviceSales"),
            serviceDesign: t("serviceDesign"),
            serviceInstall: t("serviceInstall"),
            serviceSupport: t("serviceSupport"),
          }}
        />
      </Container>
    </section>
  );
}
