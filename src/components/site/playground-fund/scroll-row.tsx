"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A single sideways-scrolling row that snaps item by item. Swipe on
 * touch screens and trackpads; from `md` up, round arrow buttons scroll
 * it by about one screenful for mouse users. Arrows hide at the ends.
 * Phones: the row runs edge to edge. From `md` up it stays within the
 * page margins.
 * Give each child `flex-none snap-start` and a width.
 */
export function ScrollRow({
  children,
  className,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  /** Names the row for screen readers, e.g. "Inside The Playground photos". */
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const frame = requestAnimationFrame(update);
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  const scrollByPage = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-soft ring-1 ring-zinc-200 transition hover:bg-white hover:text-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red md:flex";

  return (
    <div className="relative">
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] focus-visible:outline-none sm:-mx-8 sm:scroll-px-8 sm:gap-6 sm:px-8 md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden",
          className,
        )}
      >
        {children}
      </div>
      {canPrev && (
        <button
          type="button"
          onClick={() => scrollByPage(-1)}
          aria-label="Scroll left"
          className={cn(arrow, "-left-3")}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
      )}
      {canNext && (
        <button
          type="button"
          onClick={() => scrollByPage(1)}
          aria-label="Scroll right"
          className={cn(arrow, "-right-3")}
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      )}
    </div>
  );
}
