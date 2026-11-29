import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { isLocale } from "@/lib/site";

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
        <Link className="action" href="/">
          {t("back")}
        </Link>
      </p>
    </div>
  );
}
