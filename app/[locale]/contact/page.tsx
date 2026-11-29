import { getTranslations, setRequestLocale } from "next-intl/server";

import { ContactBody } from "@/components/sections";
import { pageMetadata } from "@/lib/metadata";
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
    t("contactTitle"),
    t("contactDescription"),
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

  return (
    <div className="shell page">
      <h1>{meta("contactTitle")}</h1>
      <ContactBody />
    </div>
  );
}
