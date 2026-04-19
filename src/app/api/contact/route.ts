import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

export const runtime = "nodejs";

const ContactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("A valid email is required").max(200),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal("")),
  dogName: z
    .string()
    .trim()
    .max(80)
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a bit more (at least 10 characters)")
    .max(2000),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid form data.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;
  const from = process.env.CONTACT_EMAIL_FROM;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      {
        error:
          "Contact email isn't configured yet. Please email us directly for now.",
      },
      { status: 500 }
    );
  }

  const { name, email, phone, dogName, message } = parsed.data;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #4A3B33; max-width: 560px; margin: 0 auto;">
      <h2 style="color: #C36A41; margin: 0 0 16px;">New meet &amp; greet request</h2>
      <p style="margin: 0 0 24px; color: #4A3B33; opacity: 0.7;">Someone wants to walk with PawsAndGo.</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; font-weight: 700; width: 140px;">Name</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: 700;">Email</td><td><a href="mailto:${escapeHtml(email)}" style="color:#829474;">${escapeHtml(email)}</a></td></tr>
        ${phone ? `<tr><td style="padding: 8px 0; font-weight: 700;">Phone</td><td>${escapeHtml(phone)}</td></tr>` : ""}
        ${dogName ? `<tr><td style="padding: 8px 0; font-weight: 700;">Dog</td><td>${escapeHtml(dogName)}</td></tr>` : ""}
      </table>
      <h3 style="margin: 24px 0 8px; color: #4A3B33;">Message</h3>
      <p style="background: #FAF7F2; padding: 16px 20px; border-radius: 16px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `;

  const text = [
    `New meet & greet request`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    dogName ? `Dog: ${dogName}` : null,
    ``,
    `Message:`,
    message,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New meet & greet request from ${name}${dogName ? ` (${dogName})` : ""}`,
      html,
      text,
    });

    if (result.error) {
      return NextResponse.json(
        { error: "We couldn't send your note. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again." },
      { status: 500 }
    );
  }
}
