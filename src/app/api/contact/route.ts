import { NextResponse } from "next/server";
import { CONTACT_LINKS } from "@/lib/contactLinks";

interface ContactPayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const firstName = (body.firstName ?? "").trim();
  const lastName = (body.lastName ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  if (!message) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message before submitting." },
      { status: 400 },
    );
  }

  const senderName = [firstName, lastName].filter(Boolean).join(" ") || "Portfolio Visitor";
  const resolvedSubject = subject || `Portfolio message from ${senderName}`;
  const formattedText = [
    `From: ${senderName} <${email}>`,
    `Subject: ${resolvedSubject}`,
    "",
    message,
  ].join("\n");

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL || CONTACT_LINKS.emailDisplay;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Cassy Portfolio <onboarding@resend.dev>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${resolvedSubject}`,
        text: formattedText,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text().catch(() => "");
      return NextResponse.json(
        {
          ok: false,
          error: "Email delivery service returned an error.",
          details: errText.slice(0, 200),
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, mode: "resend" });
  }

  const formspreeEndpoint =
    process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/meakgvew";
  if (formspreeEndpoint) {
    const fsRes = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: senderName,
        email,
        _replyto: email,
        subject: resolvedSubject,
        _subject: `[Portfolio] ${resolvedSubject}`,
        message,
      }),
    });

    if (!fsRes.ok) {
      return NextResponse.json(
        { ok: false, error: "Form forwarding service returned an error." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, mode: "formspree" });
  }

  return NextResponse.json({
    ok: false,
    fallback: "mailto",
    recipient: CONTACT_LINKS.emailDisplay,
  });
}
