"use client";

import { useEffect, useId, useRef, useState } from "react";

import { usePathname } from "@/i18n/navigation";
import { routing, type Locale, type Pathname } from "@/i18n/routing";
import { localizedPath } from "@/lib/site";

const labels: Record<Locale, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
};

function barePathname(pathname: string): Pathname {
  const stripped = pathname.replace(/^\/(pt|en|es)(?=\/|$)/, "") || "/";

  return (stripped === "" ? "/" : stripped) as Pathname;
}

// A globe button that opens the list of languages (a disclosure, not an ARIA
// menu: the items are ordinary links). Escape, a click outside or tabbing
// away closes it.
export function LanguageSwitch({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = barePathname(usePathname());
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointer(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      className="lang"
      ref={root}
      onBlur={(event) => {
        if (!root.current?.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={button}
        type="button"
        className="icon-button lang-button"
        aria-label={`${label}, ${locale.toUpperCase()}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.75 5.6 3.75 9S14.5 18.4 12 21M12 3C9.5 5.6 8.25 8.6 8.25 12S9.5 18.4 12 21" />
        </svg>
        <span aria-hidden="true">{locale.toUpperCase()}</span>
      </button>
      <ul id={listId} className="lang-list" hidden={!open}>
        {routing.locales.map((item) => (
          <li key={item}>
            <a
              href={localizedPath(item, pathname)}
              hrefLang={item}
              lang={item}
              aria-current={item === locale ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {labels[item]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
