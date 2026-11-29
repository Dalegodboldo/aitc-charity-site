import type { Metadata } from "next";
import {
  PGF_DESCRIPTION,
  PGF_TITLE,
  pgfShareMetadata,
} from "@/lib/playground-fund/share";

/**
 * Password form shown at /playground-fund (via src/proxy.ts) until the
 * visitor enters the review password.
 */
export const metadata: Metadata = {
  title: { absolute: PGF_TITLE },
  description: PGF_DESCRIPTION,
  robots: { index: false, follow: false },
  // Same link preview as the real page, so shared links look right
  // while it is locked.
  ...pgfShareMetadata,
};

export default async function PlaygroundFundAccessPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <section className="bg-zinc-100 py-24">
      <div className="mx-auto max-w-md px-5 sm:px-8">
        <form
          method="post"
          action="/api/playground-fund/unlock"
          className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-soft-sm"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-red">
            Coming December 1
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-ink">
            The Playground Fund
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-zinc-700">
            This page is password protected.
          </p>
          <label
            htmlFor="pgf-password"
            className="mt-6 block text-sm font-semibold text-ink"
          >
            Password
          </label>
          <input
            id="pgf-password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "pgf-password-error" : undefined}
            className={`mt-2 block h-12 w-full rounded-xl border bg-white px-4 text-base text-ink outline-none focus:border-red focus:ring-2 focus:ring-red/30 ${error ? "border-red" : "border-zinc-300"}`}
          />
          {error && (
            <p id="pgf-password-error" className="mt-1.5 text-sm text-red">
              That password didn&rsquo;t work. Please try again.
            </p>
          )}
          <button
            type="submit"
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-red px-7 text-base font-semibold text-white transition-colors hover:bg-red-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
          >
            View page
          </button>
        </form>
      </div>
    </section>
  );
}
