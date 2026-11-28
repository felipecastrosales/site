import { existsSync } from "node:fs";
import path from "node:path";

import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { ContactForm } from "@/components/contact-form";
import { profiles } from "@/lib/site";

// Section bodies shared by the one-page home and the standalone pages.

type Job = {
  id: string;
  place: string;
  role: string;
  when: string;
  line: string;
  current: boolean;
};

// A company logo is used when public/logos/<id>.(svg|png|webp|jpg) exists;
// otherwise the entry shows the place's initials. "personal" uses the portrait.
const logoTypes = ["svg", "png", "webp", "jpg"];

function logoFor(id: string) {
  if (id === "personal") {
    return "/felipe.jpg";
  }

  const type = logoTypes.find((ext) =>
    existsSync(path.join(process.cwd(), "public", "logos", `${id}.${ext}`)),
  );

  return type ? `/logos/${id}.${type}` : null;
}

function initials(place: string) {
  return place
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// Experience reads as where Felipe was and what he was there, not a CV:
// the one-line variant is behind the "Experiência" review switch.
export async function ExperienceBody() {
  const t = await getTranslations("experience");
  const jobs = t.raw("items") as Job[];

  return (
    <>
      <p className="lede">{t("intro")}</p>
      <ol className="jobs block">
        {jobs.map((job) => {
          const logo = logoFor(job.id);

          return (
            <li
              className="job"
              key={job.id}
              data-current={job.current ? "" : undefined}
            >
              <span className="logo" aria-hidden="true">
                {logo ? (
                  <Image src={logo} alt="" width={80} height={80} />
                ) : (
                  <span>{initials(job.place)}</span>
                )}
              </span>
              <div className="job-body">
                {job.when ? <time>{job.when}</time> : null}
                <strong>{job.place}</strong>
                {job.role ? <p className="job-role">{job.role}</p> : null}
                {job.line ? <p className="job-line">{job.line}</p> : null}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function ChannelIcon({ id }: { id: string }) {
  if (id === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z" />
      </svg>
    );
  }

  if (id === "youtube") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10 9.25v5.5L14.75 12 10 9.25Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

// Four layouts of the same content, compared on the live site through the
// "Conteúdo" review switch (html[data-content]); CSS shows one at a time.
export async function ContentBody({ level = 2 }: { level?: 2 | 3 }) {
  const t = await getTranslations("contentPage");
  const names = await getTranslations("profiles");
  const Heading = level === 2 ? "h2" : "h3";
  const channels = profiles.filter(
    (profile) =>
      profile.id === "instagram" ||
      profile.id === "youtube" ||
      profile.id === "x",
  );
  const topics = (
    <div className="sections">
      <article>
        <Heading>{t("technicalTitle")}</Heading>
        <p>{t("technicalBody")}</p>
      </article>
      <article>
        <Heading>{t("otherTitle")}</Heading>
        <p>{t("otherBody")}</p>
      </article>
    </div>
  );

  return (
    <>
      <div className="content-variant" data-variant="cartoes">
        <p className="lede">{t("intro")}</p>
        <ul className="channel-cards">
          {channels.map((profile) => (
            <li key={profile.id}>
              <a href={profile.href} rel="noreferrer">
                <span className="channel-icon">
                  <ChannelIcon id={profile.id} />
                </span>
                <span className="channel-name">{names(profile.id)}</span>
                <small>{profile.handle}</small>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
        <div className="topic-pair">
          <p>
            <strong>{t("technicalTitle")}</strong> {t("technicalBody")}
          </p>
          <p>
            <strong>{t("otherTitle")}</strong> {t("otherBody")}
          </p>
        </div>
      </div>

      <div className="content-variant" data-variant="destaque">
        <div className="spotlight">
          <p className="spotlight-line">
            <span>{t("spotlightCode")}</span>{" "}
            <span>{t("spotlightOther")}</span>
          </p>
          <p className="spotlight-sub">{t("intro")}</p>
          <ul className="channel-pills">
            {channels.map((profile) => (
              <li key={profile.id}>
                <a href={profile.href} rel="noreferrer">
                  <ChannelIcon id={profile.id} />
                  {names(profile.id)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="content-variant" data-variant="linhas">
        <ul className="topic-chips">
          <li>{t("technicalTitle")}</li>
          <li>{t("otherTitle")}</li>
        </ul>
        <p className="lede">{t("intro")}</p>
        <ul className="channel-rows">
          {channels.map((profile) => (
            <li key={profile.id}>
              <a href={profile.href} rel="noreferrer">
                <span className="channel-icon">
                  <ChannelIcon id={profile.id} />
                </span>
                <span className="channel-text">
                  <span className="channel-name">{names(profile.id)}</span>
                  <small>{profile.handle}</small>
                </span>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="content-variant" data-variant="atual">
        <p className="lede">{t("intro")}</p>
        {topics}
        <ul className="big-links">
          {channels.map((profile) => (
            <li key={profile.id}>
              <a href={profile.href} rel="noreferrer">
                <span>{names(profile.id)}</span>
                <small>{profile.handle}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export async function ContactBody() {
  const t = await getTranslations("contact");

  return (
    <>
      <p className="lede">{t("intro")}</p>
      <ContactForm
        siteKey={process.env.RECAPTCHA_PUBLIC_KEY ?? ""}
        labels={{
          name: t("name"),
          email: t("email"),
          subject: t("subject"),
          message: t("message"),
          send: t("send"),
          sending: t("sending"),
          success: t("success"),
          unauthorized: t("unauthorized"),
          tooMany: t("tooMany"),
          error: t("error"),
          nameRequired: t("nameRequired"),
          nameShort: t("nameShort"),
          nameLong: t("nameLong"),
          nameInvalid: t("nameInvalid"),
          emailRequired: t("emailRequired"),
          emailInvalid: t("emailInvalid"),
          subjectRequired: t("subjectRequired"),
          subjectShort: t("subjectShort"),
          subjectLong: t("subjectLong"),
          subjectInvalid: t("subjectInvalid"),
          messageRequired: t("messageRequired"),
          messageShort: t("messageShort"),
          messageLong: t("messageLong"),
          messageInvalid: t("messageInvalid"),
        }}
      />
    </>
  );
}
