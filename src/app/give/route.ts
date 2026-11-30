import { siteConfig } from "@/lib/site-config";

/**
 * /give: hand-off for every "Give with PayPal" button (PAYPAL_GIVE_PATH
 * in site-config.ts). Tapping a paypal.com link on a phone with the
 * PayPal app opens the app, which lands donors on their own account
 * instead of our charity page. A server redirect from our own domain
 * keeps the PayPal page in the browser, which a page-level script
 * redirect did not always do on iPhone.
 */
export function GET() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: siteConfig.external.paypalGive,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
