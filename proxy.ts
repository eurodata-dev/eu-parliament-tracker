import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE, pickLocale } from "@/lib/i18n/config";

// Addresses stay the same for everyone (/votes/123). Behind the scenes each language has its own
// ready-made copy of the page (/fr/votes/123), so pages are built once and then served from the cache.
const ROUTES =
  /^\/(votes|meps|trends|ask|about|methodology|contact|privacy|unsubscribe)?$|^\/votes\/\d+$|^\/meps\/\d+(\/votes\/\d+)?$/;

export function proxy(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const first = pathname.split("/")[1];

  // /fr/votes/123 -> remember French and show the normal address
  if (isLocale(first)) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(first.length + 1) || "/";
    const res = NextResponse.redirect(url);
    res.cookies.set(LOCALE_COOKIE, first, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return res;
  }

  // old MEP links with ?page=2
  const mep = pathname.match(/^\/meps\/(\d+)$/);
  const page = Number(searchParams.get("page"));
  if (mep && Number.isInteger(page) && page > 1) {
    const url = req.nextUrl.clone();
    url.pathname = `/meps/${mep[1]}/votes/${page}`;
    url.search = "";
    return NextResponse.redirect(url, 308);
  }

  const locale = pickLocale(req.cookies.get(LOCALE_COOKIE)?.value, req.headers.get("accept-language"));
  const url = req.nextUrl.clone();
  // unknown addresses all share one cached 404 page per language
  const path = ROUTES.test(pathname) ? pathname : "/missing";
  url.pathname = `/${locale}${path === "/" ? "" : path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // everything except API routes, share images, Next/Vercel internals and files like /icon.svg
  matcher: ["/((?!api/|og$|og/|_next/|_vercel/|.*\\..*).*)"],
};
