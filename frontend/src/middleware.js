import { NextResponse } from "next/server";

const CANONICAL_HOST = "paklearners.com";

/**
 * 1. www.paklearners.com → https://paklearners.com (301). Hosting-level redirect is still
 *    recommended (see MANUAL_TODO.md); this covers it if the request reaches Next.js.
 * 2. Any /category/ path with uppercase letters → lowercase (301), e.g.
 *    /category/Pak-Current-Affairs → /category/pak-current-affairs.
 *    Done here, case-sensitively: a next.config redirect source matches case-insensitively
 *    and would loop on the lowercase URL.
 */
export function middleware(request) {
  const url = request.nextUrl.clone();
  const host = (request.headers.get("host") || "").toLowerCase();

  if (host === `www.${CANONICAL_HOST}`) {
    url.host = CANONICAL_HOST;
    url.port = "";
    url.protocol = "https:";
    url.pathname = url.pathname.startsWith("/category/") ? url.pathname.toLowerCase() : url.pathname;
    return NextResponse.redirect(url, 301);
  }

  if (url.pathname.startsWith("/category/") && /[A-Z]/.test(url.pathname)) {
    url.pathname = url.pathname.toLowerCase().replace(/\/$/, "");
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|api/|favicon.ico|images/|downloads/|.*\\.(?:png|jpe?g|webp|svg|ico|pdf|txt|xml)$).*)"],
};
