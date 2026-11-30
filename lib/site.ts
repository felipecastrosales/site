import { routing, type Locale, type Pathname } from "@/i18n/routing";

export const siteUrl = "https://felipecastrosales.com";
export const siteName = "Felipe Sales";
export const xHandle = "@lfelipecsales";
export const portraitPath = "/felipe.jpg";

// Share images, one per language, made by scripts/og-images.mjs.
export function ogImage(locale: Locale) {
  return {
    url: `${siteUrl}/og/${locale}.png`,
    width: 1200,
    height: 630,
    type: "image/png",
  };
}

export const pages = [
  "/",
  "/experience",
  "/content",
  "/contact",
] as const satisfies readonly Pathname[];

export const profiles = [
  {
    id: "github",
    href: "https://github.com/felipecastrosales",
    handle: "github.com/felipecastrosales",
  },
  {
    id: "linkedin",
    href: "https://linkedin.com/in/felipecastrosales",
    handle: "in/felipecastrosales",
  },
  {
    id: "instagram",
    href: "https://instagram.com/felipecastrosales",
    handle: "@felipecastrosales",
  },
  {
    id: "youtube",
    href: "https://www.youtube.com/@felipecastrosales",
    handle: "@felipecastrosales",
  },
  {
    id: "x",
    href: "https://x.com/lfelipecsales",
    handle: "@lfelipecsales",
  },
] as const;

export function isLocale(value: string): value is Locale {
  return routing.locales.includes(value as Locale);
}

export function localizedPath(locale: Locale, pathname: Pathname) {
  const suffix = pathname === "/" ? "" : pathname;

  if (locale === routing.defaultLocale) {
    return suffix || "/";
  }

  return `/${locale}${suffix}`;
}

export function absoluteUrl(locale: Locale, pathname: Pathname) {
  const path = localizedPath(locale, pathname);

  return path === "/" ? siteUrl : `${siteUrl}${path}`;
}
