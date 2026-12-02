"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Heart, X } from "lucide-react";
import { DONATE_MODAL_OPEN_EVENT } from "@/components/site/donate-modal";
import { PlaygroundLogoBug } from "@/components/site/playground-fund/logo-bug";
import { campaignBanner, siteConfig } from "@/lib/site-config";

/**
 * GivingTuesday thank-you popup. PayPal's match is used up, so it thanks
 * donors and opens the Zeffy donate popup from "Give now". Opened by the red bar
 * above the header (campaign-banner.tsx) and, until
 * `campaignBanner.popupUntil`, by the timed site popup in book-modal.tsx
 * in place of the book promo.
 */
export function GivingTuesdayModal({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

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

  // Close this popup, then open the site's Zeffy donate popup.
  const give = () => {
    onClose();
    window.setTimeout(
      () => window.dispatchEvent(new Event(DONATE_MODAL_OPEN_EVENT)),
      50,
    );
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
            <Heart className="h-6 w-6" aria-hidden />
          </span>
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/80">
            GivingTuesday &middot; Thank you
          </p>
          <h2
            id="gt-modal-title"
            className="mt-2 font-display text-[28px] font-medium leading-tight text-white sm:text-[34px]"
          >
            Thank you, Club family
          </h2>
        </div>

        <div className="px-6 py-7 sm:px-9 sm:py-8">
          <p className="text-[16px] leading-relaxed text-zinc-700">
            You showed up for GivingTuesday, and we&rsquo;re so grateful.
            PayPal&rsquo;s matching funds have all been claimed, but
            we&rsquo;re still raising what it takes to launch The Playground
            Fund and award its first scholarships. Your gift today helps get
            it there.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={give}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red px-7 text-base font-semibold text-white transition-colors hover:bg-red-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
            >
              <Heart className="h-4 w-4" aria-hidden />
              Help launch the fund
            </button>
          </div>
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
              <PlaygroundLogoBug className="w-[40%] sm:w-[48%]" />
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8F6212]">
                Your donation in action
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-700">
                Your gift helps launch our Young Artist Scholarship Fund,
                starting with The Playground Fund. It pays tuition for young performers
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
            Always In The Club Foundation is a 501(c)(3) public charity, EIN{" "}
            {siteConfig.ein}.
          </p>
        </div>
      </div>
    </div>
  );
}
