import { getTranslations, setRequestLocale } from "next-intl/server";

import { ExperienceBody } from "@/components/sections";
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
    "/experience",
    t("experienceSeoTitle"),
    t("experienceDescription"),
    false,
    t("ogAlt"),
  );
}

export default async function ExperiencePage({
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
        data={pageGraph(locale, "/experience", {
          name: meta("experienceSeoTitle"),
          description: meta("experienceDescription"),
          home: nav("home"),
        })}
      />
      <h1>{meta("experienceTitle")}</h1>
      <ExperienceBody />
    </div>
  );
}
