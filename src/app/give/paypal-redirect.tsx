"use client";

import { useEffect } from "react";

/** Forwards to `url` as soon as the page loads. A navigation the page
 *  starts by itself (not a tap) stays in the browser rather than being
 *  handed to the PayPal app. `replace` keeps /give out of history, so
 *  Back returns to the page the donor came from. */
export function PaypalRedirect({ url }: { url: string }) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);
  return null;
}
