import type { Locale, Pathname } from "@/i18n/routing";

import { absoluteUrl, portraitPath, profiles, siteName, siteUrl } from "./site";

// schema.org data for search engines and AI answers (Person, WebSite and
// the page). Only facts from PRODUCT.md › Capabilities: nothing invented.

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const familiaCatolicaId = "https://familiacatolica.app/#organization";

const knowsAbout: Record<Locale, string[]> = {
  pt: ["Desenvolvimento de aplicativos", "Apps iOS", "Apps Android", "Desenvolvimento de sites", "Desenvolvimento web", "Apps desktop", "Desenvolvimento mobile", "Engenharia de software", "Performance de apps", "Testes A/B"],
  en: ["App development", "iOS apps", "Android apps", "Website development", "Web development", "Desktop apps", "Mobile development", "Software engineering", "App performance", "A/B testing"],
  es: ["Desarrollo de aplicaciones", "Apps iOS", "Apps Android", "Desarrollo de sitios web", "Desarrollo web", "Apps de escritorio", "Desarrollo móvil", "Ingeniería de software", "Rendimiento de apps", "Pruebas A/B"],
};

const contactType: Record<Locale, string> = {
  pt: "Projetos de apps, sites e apps desktop, vagas e parcerias",
  en: "App, website and desktop projects, jobs and partnerships",
  es: "Proyectos de apps, sitios web y escritorio, vacantes y alianzas",
};

export function siteGraph(
  locale: Locale,
  { jobTitle, description }: { jobTitle: string; description: string },
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteName,
        alternateName: "felipecastrosales",
        givenName: "Felipe",
        familyName: "Sales",
        url: siteUrl,
        image: `${siteUrl}${portraitPath}`,
        jobTitle,
        description,
        knowsAbout: knowsAbout[locale],
        knowsLanguage: ["pt", "en", "es"],
        worksFor: [
          {
            "@type": "Organization",
            name: "Sua Música",
            url: "https://www.suamusica.com.br",
          },
          { "@id": familiaCatolicaId },
        ],
        sameAs: profiles.map((profile) => profile.href),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: contactType[locale],
          url: absoluteUrl(locale, "/contact"),
          availableLanguage: ["Portuguese", "English", "Spanish"],
        },
      },
      {
        "@type": "Organization",
        "@id": familiaCatolicaId,
        name: "Família Católica",
        url: "https://familiacatolica.app",
        logo: `${siteUrl}/logos/familiacatolica.png`,
        foundingDate: "2026-09",
        founder: { "@id": personId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: siteName,
        inLanguage: ["pt-BR", "en", "es"],
        publisher: { "@id": personId },
      },
    ],
  };
}

export function pageGraph(
  locale: Locale,
  pathname: Pathname,
  { name, description, home }: { name: string; description: string; home: string },
) {
  const url = absoluteUrl(locale, pathname);
  const type =
    pathname === "/" ? "ProfilePage" : pathname === "/contact" ? "ContactPage" : "WebPage";

  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale === "pt" ? "pt-BR" : locale,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    ...(pathname === "/" ? { mainEntity: { "@id": personId } } : {}),
    primaryImageOfPage: `${siteUrl}${portraitPath}`,
    ...(pathname === "/"
      ? {}
      : {
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: home, item: absoluteUrl(locale, "/") },
              { "@type": "ListItem", position: 2, name, item: url },
            ],
          },
        }),
  };
}
