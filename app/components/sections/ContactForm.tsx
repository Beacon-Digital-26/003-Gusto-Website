"use client";

import { useActionState, useEffect } from "react";
import Script from "next/script";
import { sendEnquiry, type ContactState } from "../../actions/contact";
import { ArrowRightIcon } from "../Icons";

const initialState: ContactState = { status: "idle", message: "" };

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const inputClass =
  "mt-2 w-full rounded-lg border border-gusto-navy/20 bg-white px-4 py-3 text-sm text-gusto-slate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gusto-orange";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);

  // Turnstile tokens are single-use, so request a fresh one after each submit.
  useEffect(() => {
    if (state.status !== "idle") window.turnstile?.reset();
  }, [state]);

  return (
    <form
      action={formAction}
      aria-labelledby="contact-form-heading"
      className="mt-8 space-y-5"
    >
      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-gusto-navy">
          Name <span className="text-gusto-orange" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          className={inputClass}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-gusto-navy">
            Email <span className="text-gusto-orange" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-gusto-navy">
            Phone <span className="font-normal text-gusto-slate/70">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-gusto-navy">
          Message <span className="text-gusto-orange" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={5000}
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Honeypot field, hidden from users and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {turnstileSiteKey && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="lazyOnload"
          />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
        </>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gusto-orange px-6 py-3 font-wide text-sm font-semibold uppercase text-white disabled:cursor-not-allowed disabled:opacity-60 md:text-xs lg:text-sm"
      >
        {pending ? "Sending..." : "Send Message"}
        <ArrowRightIcon className="size-4" />
      </button>

      <p
        role={state.status === "error" ? "alert" : "status"}
        aria-live="polite"
        className={
          state.status === "error"
            ? "text-sm font-semibold text-red-700"
            : "text-sm font-semibold text-green-700"
        }
      >
        {state.message}
      </p>
    </form>
  );
}
