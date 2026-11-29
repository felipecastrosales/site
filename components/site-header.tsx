import Image from "next/image";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { localizedPath } from "@/lib/site";

import { LanguageSwitch } from "./language-switch";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

const sections = [
  { id: null, key: "home" },
  { id: "experience", key: "experience" },
  { id: "content", key: "content" },
  { id: "contact", key: "contact" },
] as const;

export async function SiteHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations("nav");
  const language = await getTranslations("language");
  const theme = await getTranslations("theme");
  const home = localizedPath(locale, "/");

  return (
    <header className="header">
      <div className="shell topbar">
        <a className="brand" href={`${home}#top`}>
          <Image src="/felipe.jpg" alt="" width={64} height={64} />
          Felipe Sales
        </a>
        <NavLinks
          label={t("label")}
          items={sections.map((section) => ({
            id: section.id,
            href: section.id ? `${home}#${section.id}` : `${home}#top`,
            label: t(section.key),
          }))}
        />
        <div className="tools">
          <LanguageSwitch locale={locale} label={language("label")} />
          <ThemeToggle toDark={theme("toDark")} toLight={theme("toLight")} />
        </div>
      </div>
    </header>
  );
}
