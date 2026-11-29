import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessToken } from "@/lib/playground-fund/access";

/**
 * Keeps /playground-fund behind a password while it is in review.
 * Without a valid access cookie the visitor sees the password form
 * (served at the same URL), and the page itself is never sent.
 */
export async function proxy(request: NextRequest) {
  const cookie = request.cookies.get(ACCESS_COOKIE)?.value;
  if (cookie && cookie === (await accessToken())) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = "/playground-fund-access";
  const res = NextResponse.rewrite(url);
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/playground-fund", "/playground-fund/:path*"],
};
