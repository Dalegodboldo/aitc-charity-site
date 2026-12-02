import type { Metadata } from "next";

/**
 * Title, description and link-preview card for /playground-fund.
 */
export const PGF_TITLE = "The Playground Fund | Always In The Club Foundation";
export const PGF_DESCRIPTION =
  "The Playground Fund pays tuition for young performers whose families can't afford it, with access to an AITCF mentor. Launched on GivingTuesday. Thank you to everyone who gave.";

const SHARE_IMAGE = {
  url: "/images/playground/playground-fund-share.jpg",
  width: 1200,
  height: 630,
  alt: "Gary Spatz with Playground students beside the headline: They earned their spot. Now help them find their voice.",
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
