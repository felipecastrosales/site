import type { Metadata } from "next";

import { routing, type Locale, type Pathname } from "@/i18n/routing";

import { absoluteUrl } from "./site";

const openGraphLocale: Record<Locale, string> = {
  pt: "pt_BR",
  en: "en_US",
  es: "es_ES",
};

export function pageMetadata(
  locale: Locale,
  pathname: Pathname,
  title: string,
  description: string,
  absoluteTitle = false,
): Metadata {
  const languages = Object.fromEntries(
    routing.locales.map((item) => [item, absoluteUrl(item, pathname)]),
  );

  languages["x-default"] = absoluteUrl(routing.defaultLocale, pathname);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: absoluteUrl(locale, pathname),
      languages,
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(locale, pathname),
      siteName: "Felipe Sales",
      locale: openGraphLocale[locale],
      type: "website",
    },
  };
}
