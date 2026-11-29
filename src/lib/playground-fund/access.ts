/**
 * Password gate for /playground-fund while it is in review.
 *
 * The password lives on the server only. Set PLAYGROUND_FUND_PASSWORD in
 * Vercel to change it (it falls back to the agreed review password). The
 * browser gets a cookie holding a SHA-256 of the password, so changing
 * the password logs everyone out. To open the page to the public, remove
 * src/proxy.ts.
 */
export const ACCESS_COOKIE = "pgf_access";
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function accessPassword(): string {
  return process.env.PLAYGROUND_FUND_PASSWORD || "mmc";
}

export async function accessToken(): Promise<string> {
  const bytes = new TextEncoder().encode(`pgf:${accessPassword()}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}
