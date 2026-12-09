import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/validations";

// Simple in-memory rate limiter per IP for basic abuse protection.
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  if (requestLog.size > 500) {
    for (const [key, entries] of requestLog.entries()) {
      const active = entries.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) requestLog.delete(key);
      else requestLog.set(key, active);
    }
  }

  const timestamps = requestLog.get(ip) || [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

export async function POST(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many messages sent recently. Please wait a minute and try again.",
      },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateContactPayload(body);

  if (validation.isSpam) {
    return NextResponse.json(
      { ok: false, message: "Submission rejected." },
      { status: 400 }
    );
  }

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Contact form email delivery is not configured yet. Add RESEND_API_KEY and CONTACT_TO_EMAIL to your environment variables (see README.md).",
      },
      { status: 503 }
    );
  }

  const { name, email, subject, message } = validation.data;
  const resolvedSubject = subject
    ? `[Portfolio] ${subject}`
    : `[Portfolio] New message from ${name}`;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: resolvedSubject,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Email service could not deliver the message. Please verify your Resend configuration.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you—your message has been delivered.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to reach the email service right now. Please try again later.",
      },
      { status: 502 }
    );
  }
}
