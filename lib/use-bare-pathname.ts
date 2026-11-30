"use client";

import { usePathname } from "next/navigation";

import type { Pathname } from "@/i18n/routing";

// The current path without its locale prefix ("/en/contact" → "/contact").
// Plain next/navigation, so the browser does not load next-intl's client.
export function useBarePathname(): Pathname {
  const stripped = usePathname().replace(/^\/(pt|en|es)(?=\/|$)/, "");

  return (stripped || "/") as Pathname;
}
