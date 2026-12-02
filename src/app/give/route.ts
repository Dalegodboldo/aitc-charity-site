import { siteConfig } from "@/lib/site-config";

/**
 * /give: short giving link from the GivingTuesday emails and posts.
 * PayPal's match is used up, so it now forwards to the Zeffy donation
 * form. On the site itself, Give buttons open the Zeffy popup instead.
 */
export function GET() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: siteConfig.external.donate,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
