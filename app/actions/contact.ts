"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

// Per-instance memory only; use a shared store (e.g. Upstash Redis) if hosted on serverless.
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    submissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

async function passesTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      },
    );
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch (err) {
    console.error("Contact form: Turnstile verification failed.", err);
    return false;
  }
}

function field(formData: FormData, key: string, max: number) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function sendEnquiry(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: bots fill this hidden field, so pretend success and drop it.
  if (field(formData, "website", 200)) {
    return { status: "success", message: "Thank you! We'll be in touch soon." };
  }

  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

  if (!(await passesTurnstile(field(formData, "cf-turnstile-response", 2048), ip))) {
    return {
      status: "error",
      message: "Security check failed. Please refresh the page and try again.",
    };
  }

  const name = field(formData, "name", 100).replace(/[\r\n]+/g, " ");
  const email = field(formData, "email", 200);
  const phone = field(formData, "phone", 30);
  const message = field(formData, "message", 5000);

  if (!name || !message || !EMAIL_PATTERN.test(email)) {
    return {
      status: "error",
      message: "Please fill in your name, a valid email and a message.",
    };
  }

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Too many messages sent. Please try again in a few minutes.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error("Contact form: missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL.");
    return {
      status: "error",
      message: "Sorry, we couldn't send your message. Please call or email us instead.",
    };
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: email,
      subject: `Website enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\n${message}`,
    });

    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("Contact form: failed to send email.", err);
    return {
      status: "error",
      message: "Sorry, we couldn't send your message. Please call or email us instead.",
    };
  }

  return { status: "success", message: "Thank you! We'll be in touch soon." };
}
