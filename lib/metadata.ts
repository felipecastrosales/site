import type { Metadata } from "next";

import { routing, type Locale, type Pathname } from "@/i18n/routing";

import { absoluteUrl, ogImage, siteName, xHandle } from "./site";

export const openGraphLocale: Record<Locale, string> = {
  pt: "pt_BR",
  en: "en_US",
  es: "es_ES",
};

// `title` is the page's own part; the layout's template adds "· Felipe Sales"
// unless `absoluteTitle` is set (the home already starts with the name).
export function pageMetadata(
  locale: Locale,
  pathname: Pathname,
  title: string,
  description: string,
  absoluteTitle = false,
  imageAlt = siteName,
): Metadata {
  const languages = Object.fromEntries(
    routing.locales.map((item) => [item, absoluteUrl(item, pathname)]),
  );

  languages["x-default"] = absoluteUrl(routing.defaultLocale, pathname);

  const fullTitle = absoluteTitle ? title : `${title} · ${siteName}`;
  const image = { ...ogImage(locale), alt: imageAlt };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: absoluteUrl(locale, pathname),
      languages,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(locale, pathname),
      siteName,
      locale: openGraphLocale[locale],
      alternateLocale: routing.locales
        .filter((item) => item !== locale)
        .map((item) => openGraphLocale[item]),
      type: pathname === "/" ? "profile" : "website",
      ...(pathname === "/"
        ? { firstName: "Felipe", lastName: "Sales", username: "felipecastrosales" }
        : {}),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      site: xHandle,
      creator: xHandle,
      images: [image],
    },
  };
}
