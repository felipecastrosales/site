"use client";

import { useSyncExternalStore } from "react";

import { themeStorageKey, type Theme } from "@/lib/theme";

const query = "(prefers-color-scheme: dark)";

function currentTheme(): Theme {
  const chosen = document.documentElement.getAttribute("data-theme");

  if (chosen === "light" || chosen === "dark") {
    return chosen;
  }

  return window.matchMedia(query).matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  const observer = new MutationObserver(onChange);

  media.addEventListener("change", onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  return () => {
    media.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

export function ThemeToggle({
  toDark,
  toLight,
}: {
  toDark: string;
  toLight: string;
}) {
  // null on the server: the icon is picked by CSS, the label once hydrated.
  const theme = useSyncExternalStore<Theme | null>(
    subscribe,
    currentTheme,
    () => null,
  );

  function toggle() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    const device: Theme = window.matchMedia(query).matches ? "dark" : "light";
    const root = document.documentElement;

    // Back to the device's theme: forget the override so the site follows
    // the device again from now on.
    if (next === device) {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", next);
    }

    try {
      if (next === device) {
        localStorage.removeItem(themeStorageKey);
      } else {
        localStorage.setItem(themeStorageKey, next);
      }
    } catch {
      // Storage blocked: the choice lasts for this page only.
    }
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === "dark" ? toLight : toDark}
    >
      <svg
        className="sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
      <svg
        className="moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
