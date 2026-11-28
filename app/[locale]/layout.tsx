import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Geist } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ReviewSwitches } from "@/components/review-switches";
import { routing } from "@/i18n/routing";
import { isLocale, siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme";

import "../globals.css";

const sans = Geist({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-sans",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={sans.variable}
      data-theme="dark"
      data-content="cartoes"
      data-experience="cargo"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <NextIntlClientProvider messages={messages}>
          <a className="skip" href="#main">
            {t("skip")}
          </a>
          <SiteHeader locale={locale} />
          <main id="main">{children}</main>
          <SiteFooter locale={locale} />
          <ReviewSwitches
            groups={[
              {
                option: "experience",
                label: t("experienceOption.label"),
                names: {
                  cargo: t("experienceOption.cargo"),
                  linha: t("experienceOption.linha"),
                },
              },
              {
                option: "content",
                label: t("contentOption.label"),
                names: {
                  cartoes: t("contentOption.cartoes"),
                  destaque: t("contentOption.destaque"),
                  linhas: t("contentOption.linhas"),
                  atual: t("contentOption.atual"),
                },
              },
            ]}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};
