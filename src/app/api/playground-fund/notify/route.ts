/**
 * Notify-me signups from /playground-fund, sent straight to Sender.
 *
 * Each signup is added (or updated, if the email is already a Sender
 * subscriber) and put in "Playground Fund - All Interest" plus the group
 * for the role they picked. Sender merges groups, so existing subscribers
 * keep every group they already had.
 *
 * Needs SENDER_API_TOKEN (a Sender API access token) in the server
 * environment. It is read here only and never reaches the browser.
 */

const SENDER_API = "https://api.sender.net/v2/subscribers";

/** Sender group IDs (from Sender > Groups). */
const GROUPS = {
  all: "ervOxp", // Playground Fund - All Interest
  "Parent or guardian": "avzVB5", // Playground Fund - Parents
  "Donor or supporter": "dwAWD8", // Playground Fund - Donors
  "Playground staff": "axBXEB", // Playground Fund - Playground Staff
} as const;

type Role = Exclude<keyof typeof GROUPS, "all">;
const ROLES = Object.keys(GROUPS).filter((k) => k !== "all") as Role[];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Best-effort rate limit: at most 5 signups per IP per 10 minutes on a
 * warm server instance. Serverless instances don't share memory, so this
 * only slows down a single burst; the honeypot does most of the work. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Honeypot: real people never fill this in. Pretend it worked.
  if (typeof data._gotcha === "string" && data._gotcha.trim() !== "") {
    return json({ ok: true });
  }

  const name = String(data.name ?? "").trim().slice(0, 120);
  const email = String(data.email ?? "").trim().toLowerCase().slice(0, 254);
  const role = String(data.role ?? "") as Role;

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Please enter your name.";
  if (!email) fieldErrors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email))
    fieldErrors.email = "Please enter a valid email address.";
  if (Object.keys(fieldErrors).length) {
    return json({ ok: false, error: "invalid", fieldErrors }, 422);
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "rate_limited" }, 429);
  }

  const token = process.env.SENDER_API_TOKEN;
  if (!token) {
    console.error("playground-fund notify: SENDER_API_TOKEN is not set");
    return json({ ok: false, error: "not_configured" }, 503);
  }

  const [firstname, ...rest] = name.split(/\s+/);
  const groups: string[] = [GROUPS.all];
  if (ROLES.includes(role)) groups.push(GROUPS[role]);

  try {
    const res = await fetch(SENDER_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email,
        firstname,
        ...(rest.length ? { lastname: rest.join(" ") } : {}),
        groups,
        trigger_automation: false,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      // Log the status only. No names or emails in logs.
      console.error("playground-fund notify: Sender responded", res.status);
      return json({ ok: false, error: "upstream" }, 502);
    }
  } catch {
    console.error("playground-fund notify: could not reach Sender");
    return json({ ok: false, error: "upstream" }, 502);
  }

  return json({ ok: true });
}
