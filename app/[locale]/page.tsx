import { existsSync } from "node:fs";
import path from "node:path";

import type { CSSProperties } from "react";

import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import {
  ContactBody,
  ContentBody,
  ExperienceBody,
} from "@/components/sections";
import { isLocale, profiles } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

const profileName: Record<(typeof profiles)[number]["id"], string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  youtube: "YouTube",
  x: "X",
};

// The portrait lives at public/felipe.jpg; without it the home is one column.
const portrait = "/felipe.jpg";
const hasPortrait = existsSync(path.join(process.cwd(), "public", portrait));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata(
    locale,
    "/",
    t("homeTitle"),
    t("homeDescription"),
    true,
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return null;
  }

  setRequestLocale(locale);
  const t = await getTranslations("home");
  const meta = await getTranslations("meta");
  const channels = profiles.filter(
    (profile) => profile.id !== "linkedin" && profile.id !== "x",
  );
  const step = (i: number) => ({ "--i": i }) as CSSProperties;
  const sections = [
    { id: "experience", title: meta("experienceTitle"), body: <ExperienceBody /> },
    { id: "content", title: meta("contentTitle"), body: <ContentBody level={3} /> },
    { id: "contact", title: meta("contactTitle"), body: <ContactBody /> },
  ];

  // One page: the hero, then every section in order (DESIGN.md › Home).
  return (
    <>
      <section className="shell hero">
        <div className="hero-copy">
          <h1 className="hero-name">Felipe Sales</h1>
          <p className="statement rise">
            <span>{t("founder")}</span> <span>{t("role")}</span>
          </p>
          <p className="hero-sub rise" style={step(1)}>
            {t("publishes")}
          </p>
          <div className="hero-actions rise" style={step(2)}>
            <a className="button" href="#contact">
              {t("write")}
            </a>
            <ul className="hero-links">
              {channels.map((profile) => (
                <li key={profile.id}>
                  <a href={profile.href} rel="noreferrer">
                    {profileName[profile.id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {hasPortrait ? (
          <figure className="portrait">
            <Image
              src={portrait}
              alt={t("photo")}
              width={1311}
              height={1311}
              sizes="(min-width: 960px) 28rem, 100vw"
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        ) : null}
      </section>
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="shell chapter"
          aria-labelledby={`${section.id}-title`}
        >
          <h2 id={`${section.id}-title`}>{section.title}</h2>
          <div className="chapter-body">{section.body}</div>
        </section>
      ))}
    </>
  );
}
