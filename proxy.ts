import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";

import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

// Portuguese has no prefix. next-intl sends /pt… to the unprefixed path with
// a temporary 307; a permanent 308 tells search engines the move is final.
const defaultPrefix = new RegExp(`^/${routing.defaultLocale}(?=/|$)`);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (defaultPrefix.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(defaultPrefix, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
