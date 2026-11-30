import { getTranslations, setRequestLocale } from "next-intl/server";

import { ContactBody } from "@/components/sections";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { pageGraph } from "@/lib/structured-data";
import { isLocale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata(
    locale,
    "/contact",
    t("contactSeoTitle"),
    t("contactDescription"),
    false,
    t("ogAlt"),
  );
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return null;
  }

  setRequestLocale(locale);
  const meta = await getTranslations("meta");
  const nav = await getTranslations("nav");

  return (
    <div className="shell page">
      <JsonLd
        data={pageGraph(locale, "/contact", {
          name: meta("contactSeoTitle"),
          description: meta("contactDescription"),
          home: nav("home"),
        })}
      />
      <h1>{meta("contactTitle")}</h1>
      <ContactBody />
    </div>
  );
}
