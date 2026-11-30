import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { isLocale, localizedPath } from "@/lib/site";

export default async function NotFound() {
  const locale = await getLocale();

  if (isLocale(locale)) {
    setRequestLocale(locale);
  }

  const t = await getTranslations("notFound");

  return (
    <div className="shell page">
      <h1>{t("title")}</h1>
      <p className="lede">{t("body")}</p>
      <p>
        <a
          className="action"
          href={localizedPath(isLocale(locale) ? locale : routing.defaultLocale, "/")}
        >
          {t("back")}
        </a>
      </p>
    </div>
  );
}
