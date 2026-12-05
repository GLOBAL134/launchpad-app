import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Send English-preferring visitors from the root to the English landing.
// Russian-speaking visitors keep the existing Russian landing.
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname !== "/") return NextResponse.next();
  const accept = (request.headers.get("accept-language") || "").toLowerCase();
  const prefersRussian = /(^|,)\s*(ru|be|uk|kk)(-|;|,|$)/.test(accept);
  if (!prefersRussian) {
    const url = request.nextUrl.clone();
    url.pathname = "/en";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
