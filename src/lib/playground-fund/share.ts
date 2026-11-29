import type { Metadata } from "next";

/**
 * Title, description and link-preview card for /playground-fund. Shared
 * by the page and its password page, so a link texted or posted while
 * the page is locked still previews as the fund (apps fetch it without
 * the password).
 */
export const PGF_TITLE = "The Playground Fund | Always In The Club Foundation";
export const PGF_DESCRIPTION =
  "The Playground Fund pays tuition for young performers whose families can't afford it. We're launching it on GivingTuesday, and PayPal matches eligible gifts up to $250.";

const SHARE_IMAGE = {
  url: "/images/playground/playground-fund-share.jpg",
  width: 1200,
  height: 630,
  alt: "Gary Spatz with Playground students beside the headline: The Mouseketeers got their shot. Give the next kid theirs.",
};

export const pgfShareMetadata: Pick<Metadata, "openGraph" | "twitter"> = {
  openGraph: {
    type: "website",
    url: "/playground-fund",
    siteName: "Always In The Club Foundation",
    title: PGF_TITLE,
    description: PGF_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PGF_TITLE,
    description: PGF_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};
