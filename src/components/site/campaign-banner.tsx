"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Gift,
  Share2,
  X,
} from "lucide-react";
import { PaypalAppTip } from "@/components/site/paypal-app-tip";
import { TrackedOutboundLink } from "@/components/site/tracked-outbound-link";
import { campaignBanner, PAYPAL_GIVE_PATH, siteConfig } from "@/lib/site-config";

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

const SHARE_TEXT =
  "This giving season, PayPal has committed $1 million to match eligible donations to charities. Gifts to Always In The Club Foundation can be matched up to $250 per donor. Terms and conditions apply. #GivingTuesday #GivingSeason";

function GivingTuesdayModal({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  // Scroll lock, focus on open, focus back to the bar on close.
  useEffect(() => {
    const previous = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, []);

  // Esc closes; Tab stays inside the popup.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!items || items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panelRef.current?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Phones get the native share sheet; elsewhere the message and link are
  // copied to the clipboard.
  const share = async () => {
    const url = `${window.location.origin}${campaignBanner.href}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "GivingTuesday donation match", text: SHARE_TEXT, url });
      } catch {
        /* closed the share sheet */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gt-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
    >
      <div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-ink/65 backdrop-blur-sm animate-in fade-in duration-300 motion-reduce:animate-none"
      />
      <div
        ref={panelRef}
        className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white text-ink shadow-soft animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/55 text-white backdrop-blur-sm transition-colors hover:bg-ink/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        {/* Header: photo of Mouseketeers with students, then the red
            title band. The gift badge straddles the two. */}
        <div className="relative aspect-[2/1] w-full bg-ink sm:aspect-[5/2]">
          <Image
            src="/images/givingtuesday-mouseketeers-students.jpg"
            alt="Mouseketeers and students cheering together at Disney"
            fill
            priority
            sizes="(min-width: 700px) 672px, 100vw"
            className="object-cover object-[center_35%]"
          />
        </div>
        <div className="relative bg-red px-6 pb-7 pt-10 text-white sm:px-9 sm:pb-8 sm:pt-11">
          <span className="absolute -top-7 left-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red ring-4 ring-white sm:left-9">
            <Gift className="h-6 w-6" aria-hidden />
          </span>
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/80">
            GivingTuesday &middot; December 1
          </p>
          <h2
            id="gt-modal-title"
            className="mt-2 font-display text-[28px] font-medium leading-tight text-white sm:text-[34px]"
          >
            PayPal is matching eligible donations
          </h2>
        </div>

        <div className="px-6 py-7 sm:px-9 sm:py-8">
          <p className="text-[16px] leading-relaxed text-zinc-700">
            PayPal has committed $1 million to match eligible donations to
            charities this giving season. Starting December 1, eligible gifts
            can be matched up to $250 per donor.
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            <div className="flex flex-col rounded-xl bg-zinc-100 p-4">
              <dt className="mt-2 text-[13px] leading-snug text-zinc-600">
                Matched per eligible donor
              </dt>
              <dd className="order-first font-display text-[30px] font-medium leading-none text-red">
                $250
              </dd>
            </div>
            <div className="flex flex-col rounded-xl bg-zinc-100 p-4">
              <dt className="mt-2 text-[13px] leading-snug text-zinc-600">
                In matching funds per charity
              </dt>
              <dd className="order-first font-display text-[30px] font-medium leading-none text-red">
                $10,000
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-700">
            Whether you give $5, $25 or $100, every donation matters.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <TrackedOutboundLink
              href={PAYPAL_GIVE_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red px-7 text-base font-semibold text-white no-underline transition-colors hover:bg-red-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
            >
              Give with PayPal
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </TrackedOutboundLink>
            <button
              type="button"
              onClick={share}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-zinc-300 px-6 text-base font-semibold text-ink transition-colors hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden />
                  Copied
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" aria-hidden />
                  Share the match
                </>
              )}
            </button>
          </div>
          <PaypalAppTip className="mt-3" />
          {/* Your donation in action */}
          <div className="mt-7 overflow-hidden rounded-2xl border border-zinc-200 sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="relative aspect-[16/9] sm:aspect-auto">
              <Image
                src="/images/playground/gary-spatz-students-outdoors.jpg"
                alt="Gary Spatz with a group of smiling Playground students"
                fill
                sizes="(min-width: 640px) 250px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6212]">
                Your donation in action
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-700">
                Your gift launches our Young Artist Scholarship Fund, starting
                with The Playground Fund. It pays tuition for young performers
                whose families can&rsquo;t afford it, and each scholar gets
                access to an AITCF mentor.
              </p>
              <Link
                href={campaignBanner.href}
                onClick={onClose}
                className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-red no-underline hover:text-red-deep"
              >
                See the scholarship fund
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <p className="mt-5 text-[13px] leading-relaxed text-zinc-500">
            Terms and conditions apply.{" "}
            <a
              href={siteConfig.external.paypalMatchTerms}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 underline underline-offset-2 hover:text-ink"
            >
              See PayPal&rsquo;s match terms
            </a>
            . Always In The Club Foundation is a 501(c)(3) public charity, EIN{" "}
            {siteConfig.ein}.
          </p>
        </div>
      </div>
    </div>
  );
}
