import { NextResponse } from "next/server";

/**
 * Case-sensitive redirect. A next.config redirect for this path also matches
 * the lowercase URL on case-insensitive hosts and loops.
 */
export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (pathname === "/category/Pak-Current-Affairs" || pathname === "/category/Pak-Current-Affairs/") {
    const url = request.nextUrl.clone();
    url.pathname = "/category/pak-current-affairs";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/category/:path*"],
};
