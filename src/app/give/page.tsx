import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { PaypalRedirect } from "./paypal-redirect";

export const metadata: Metadata = {
  title: "Give with PayPal",
  robots: { index: false, follow: false },
};

/**
 * Hand-off page for every "Give with PayPal" button. It forwards to the
 * PayPal charity page by itself, without a tap, so phones with the PayPal
 * app keep the donate page in the browser instead of opening the app. See
 * PAYPAL_GIVE_PATH in site-config.ts.
 */
export default function GivePage() {
  const url = siteConfig.external.paypalGive;
  return (
    <section className="flex flex-1 items-center justify-center bg-white px-5 py-24 text-center">
      <PaypalRedirect url={url} />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${url}`} />
      </noscript>
      <div className="max-w-md">
        <p className="font-display text-2xl font-medium text-ink">
          Taking you to PayPal&hellip;
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">
          Your gift goes to Always In The Club Foundation through PayPal.
        </p>
        <a
          href={url}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-red px-7 text-base font-semibold text-white no-underline hover:bg-red-deep hover:text-white"
        >
          Continue to PayPal
        </a>
      </div>
    </section>
  );
}
