"use client";

import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Gift } from "lucide-react";
import { GivingTuesdayModal } from "@/components/site/giving-tuesday-modal";
import { campaignBanner } from "@/lib/site-config";

/**
 * Thin site-wide GivingTuesday bar above the header. Clicking it opens a
 * popup about PayPal's donation match, with a "Your donation in action"
 * panel that links to the scholarship page. Turn it on or off, or change
 * its wording, in `campaignBanner` in site-config.ts. Hidden on the
 * scholarship page (`campaignBanner.href`).
 */
export function CampaignBanner() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const pathname = usePathname();
  if (!campaignBanner.enabled) return null;
  // The scholarship page has its own match details, so no bar there.
  if (pathname === campaignBanner.href) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group block w-full bg-red text-white transition-colors hover:bg-red-deep focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
      >
        <span className="mx-auto flex min-h-11 max-w-6xl items-center justify-center gap-x-2 px-5 py-2 text-center text-[13px] leading-snug sm:px-8 sm:text-sm">
          <Gift className="h-4 w-4 shrink-0" aria-hidden />
          <span className="sm:hidden">
            <strong className="font-semibold">{campaignBanner.leadShort}</strong>{" "}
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
      </button>
      {open && <GivingTuesdayModal onClose={close} />}
    </>
  );
}
