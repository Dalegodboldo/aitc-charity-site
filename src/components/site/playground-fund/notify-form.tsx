"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

/**
 * "Get an email when applications open" form for /playground-fund.
 *
 * Posts to Formspree, the form service the site already uses for its
 * contact form. Set NEXT_PUBLIC_PLAYGROUND_FORMSPREE_ID to a Formspree
 * form that delivers to the AITCF programs inbox. Until it is set the
 * site-wide NEXT_PUBLIC_FORMSPREE_ID is used, and with neither set the
 * form says so and points people to the contact email.
 *
 * Every submission is tagged playground-fund-interest with the chosen
 * role. Spam is handled by Formspree's own rate limiting plus the
 * _gotcha honeypot. No CAPTCHA, and nothing personal goes into URLs or
 * analytics.
 */
const FORMSPREE_ID =
  process.env.NEXT_PUBLIC_PLAYGROUND_FORMSPREE_ID ??
  process.env.NEXT_PUBLIC_FORMSPREE_ID;
const FORMSPREE_URL = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : null;

const ROLES = [
  "Parent or guardian",
  "Donor or supporter",
  "Playground staff",
] as const;

type FieldErrors = { name?: string; email?: string };
type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email))
    errors.email = "Please enter a valid email address.";
  return errors;
}

const inputClass =
  "mt-2 block h-12 w-full rounded-xl border bg-white px-4 text-base text-ink outline-none transition-colors focus:border-red focus:ring-2 focus:ring-red/30";

export function NotifyForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    if (found.name || found.email) {
      const first = form.querySelector<HTMLElement>(
        found.name ? "#notify-name" : "#notify-email",
      );
      first?.focus();
      return;
    }

    const fallback = `Something went wrong. Please try again, or email us at ${siteConfig.contact.email}.`;
    if (!FORMSPREE_URL) {
      setStatus({ kind: "error", message: fallback });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) {
        setStatus({ kind: "error", message: fallback });
        return;
      }
      setStatus({ kind: "success" });
    } catch {
      setStatus({ kind: "error", message: fallback });
    }
  }

  if (status.kind === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-soft-sm"
      >
        <p className="font-display text-2xl font-medium leading-snug text-ink">
          Thanks. We&rsquo;ll email you when applications open.
        </p>
      </div>
    );
  }

  const submitting = status.kind === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="notify-title"
      className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-soft-sm sm:p-8"
    >
      <h3
        id="notify-title"
        className="font-display text-2xl font-medium leading-snug text-ink"
      >
        Get an email when applications open
      </h3>

      <div className="mt-6 grid gap-5">
        <div>
          <label
            htmlFor="notify-name"
            className="block text-sm font-semibold text-ink"
          >
            Your name
          </label>
          <input
            id="notify-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "notify-name-error" : undefined}
            className={`${inputClass} ${errors.name ? "border-red" : "border-zinc-300"}`}
          />
          {errors.name && (
            <p id="notify-name-error" className="mt-1.5 text-sm text-red">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="notify-email"
            className="block text-sm font-semibold text-ink"
          >
            Email
          </label>
          <input
            id="notify-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "notify-email-error" : undefined}
            className={`${inputClass} ${errors.email ? "border-red" : "border-zinc-300"}`}
          />
          {errors.email && (
            <p id="notify-email-error" className="mt-1.5 text-sm text-red">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="notify-role"
            className="block text-sm font-semibold text-ink"
          >
            I&rsquo;m a
          </label>
          <select
            id="notify-role"
            name="role"
            defaultValue={ROLES[0]}
            className={`${inputClass} border-zinc-300`}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Routing for the inbox: tag + subject. */}
        <input type="hidden" name="tag" value="playground-fund-interest" />
        <input
          type="hidden"
          name="_subject"
          value="The Playground Fund: notify me when applications open"
        />
        {/* Honeypot. Real people never see or fill this. */}
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden
        />

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-red px-7 text-base font-semibold text-white transition-colors hover:bg-red-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Sending…" : "Notify me"}
          </button>
          <p className="mt-3 text-[13px] leading-relaxed text-zinc-600">
            We&rsquo;ll only use this to email you about The Playground Fund.
          </p>
        </div>

        <p
          role="alert"
          className={
            status.kind === "error"
              ? "rounded-xl border border-red/30 bg-red/5 p-4 text-[15px] text-red-deep"
              : "sr-only"
          }
        >
          {status.kind === "error" ? status.message : ""}
        </p>
      </div>
    </form>
  );
}
