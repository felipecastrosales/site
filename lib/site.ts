import { routing, type Locale, type Pathname } from "@/i18n/routing";

export const siteUrl = "https://felipecastrosales.com";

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
