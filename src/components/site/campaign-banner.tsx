"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { campaignBanner } from "@/lib/site-config";

/**
 * Thin site-wide campaign bar above the header (GivingTuesday). Turn it
 * on or off, or change its text and link, in `campaignBanner` in
 * site-config.ts. Hidden on the page it links to.
 */
export function CampaignBanner() {
  const pathname = usePathname();
  if (!campaignBanner.enabled) return null;
  if (pathname === campaignBanner.href) return null;

  return (
    <Link
      href={campaignBanner.href}
      className="group block bg-red text-white no-underline transition-colors hover:bg-red-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      <span className="mx-auto flex min-h-11 max-w-6xl items-center justify-center gap-x-2 px-5 py-2 text-center text-[13px] leading-snug sm:px-8 sm:text-sm">
        <span className="sm:hidden">
          <strong className="font-semibold">{campaignBanner.leadShort}</strong>
          {" "}
          {campaignBanner.textShort}
        </span>
        <span className="hidden sm:inline">
          <strong className="font-semibold">{campaignBanner.lead}</strong>{" "}
          {campaignBanner.text}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-semibold underline decoration-white/50 underline-offset-2 group-hover:decoration-white">
          {campaignBanner.cta}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
