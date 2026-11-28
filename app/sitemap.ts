import type { MetadataRoute } from "next";

import { routing, type Pathname } from "@/i18n/routing";
import { absoluteUrl, pages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((pathname) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, pathname as Pathname),
      lastModified: new Date("2026-11-23"),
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
