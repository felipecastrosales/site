import type { MetadataRoute } from "next";

import { routing, type Pathname } from "@/i18n/routing";
import { absoluteUrl, pages, portraitPath, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((pathname) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, pathname as Pathname),
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly" as const,
      priority: pathname === "/" ? 1 : pathname === "/contact" ? 0.8 : 0.6,
      ...(pathname === "/" ? { images: [`${siteUrl}${portraitPath}`] } : {}),
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((item) => [
              item,
              absoluteUrl(item, pathname as Pathname),
            ]),
          ),
          "x-default": absoluteUrl(routing.defaultLocale, pathname as Pathname),
        },
      },
    })),
  );
}
