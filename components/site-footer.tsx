import { getTranslations } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { profiles } from "@/lib/site";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations("profiles");
  const signature = await getTranslations();

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-inner small">
        <p className="signature" lang={locale}>
          {signature("signature")}
        </p>
        <ul className="profile-list">
          {profiles.map((profile) => (
            <li key={profile.id}>
              <a href={profile.href} rel="noreferrer">
                {t(profile.id)}
              </a>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </footer>
  );
}
