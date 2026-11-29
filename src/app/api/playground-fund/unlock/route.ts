import { NextResponse, type NextRequest } from "next/server";
import {
  ACCESS_COOKIE,
  ACCESS_MAX_AGE,
  accessPassword,
  accessToken,
} from "@/lib/playground-fund/access";

/** Checks the review password and, if it matches, sets the access cookie
 *  and sends the visitor back to /playground-fund. */
export async function POST(request: NextRequest) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "").trim();

  const target = new URL("/playground-fund", request.url);
  if (password !== accessPassword()) {
    target.searchParams.set("error", "1");
    return NextResponse.redirect(target, 303);
  }

  const res = NextResponse.redirect(target, 303);
  res.cookies.set(ACCESS_COOKIE, await accessToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/playground-fund",
    maxAge: ACCESS_MAX_AGE,
  });
  return res;
}
