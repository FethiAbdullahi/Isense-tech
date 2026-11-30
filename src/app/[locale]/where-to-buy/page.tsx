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
            whoTitle: t("whoTitle"),
            endUserTitle: t("endUserTitle"),
            endUserBody: t("endUserBody"),
            proTitle: t("proTitle"),
            proBody: t("proBody"),
            viewOptions: t("viewOptions"),
            back: t("back"),
            authorized: t("authorized"),
            showContact: t("showContact"),
            hideContact: t("hideContact"),
            requestCall: t("requestCall"),
            requestSent: t("requestSent"),
            callLead: t("callLead"),
            callName: t("callName"),
            callPhone: t("callPhone"),
            callSubmit: t("callSubmit"),
            services: t("services"),
            empty: t("empty"),
          }}
        />
      </Container>
    </section>
  );
}
