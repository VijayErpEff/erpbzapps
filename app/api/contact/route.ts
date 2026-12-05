import { NextRequest, NextResponse } from "next/server";
import { escapeHtml, mailConfig, sendMail } from "@/lib/graph-mail";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_LEGAL_NAME } from "@/lib/constants";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  website?: unknown; // honeypot
  service?: unknown;
  message?: unknown;
  startedAt?: unknown; // ms timestamp when the form was rendered
};

const LIMITS = { name: 120, email: 254, phone: 40, company: 160, service: 120, message: 5000 };
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/* Best-effort per-instance limiter. Serverless instances don't share memory, so this
   only slows down a burst against one warm instance; the honeypot and timing check
   below do most of the bot filtering. */
const hits = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW = 60 * 60 * 1000;

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + RATE_WINDOW });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
}

function field(v: unknown, max: number) {
  return typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";
}

/** Single-line values go into headers and subject lines: no line breaks allowed. */
function oneLine(v: string) {
  return v.replace(/[\r\n]+/g, " ");
}

const ok = () =>
  NextResponse.json({ success: true, message: "Thank you. We'll reply within one business day." }, { status: 200 });

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "We couldn't read that submission. Please try again." }, { status: 400 });
  }

  // Bots: honeypot filled, or submitted faster than a person can type. Pretend success.
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if (field(body.website, 200) || (startedAt && Date.now() - startedAt < 2500)) return ok();

  const ip =
    request.headers.get("x-nf-client-connection-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: `Too many messages from this connection. Please email ${CONTACT_EMAIL} instead.` },
      { status: 429 }
    );
  }

  const data = {
    name: oneLine(field(body.name, LIMITS.name)),
    email: oneLine(field(body.email, LIMITS.email)),
    phone: oneLine(field(body.phone, LIMITS.phone)),
    company: oneLine(field(body.company, LIMITS.company)),
    service: oneLine(field(body.service, LIMITS.service)),
    message: field(body.message, LIMITS.message),
  };

  const errors: Record<string, string> = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (!data.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "That email address doesn't look complete.";
  if (!data.message) errors.message = "Please tell us a little about what you need.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Please fix the highlighted fields.", fields: errors }, { status: 400 });
  }

  const cfg = mailConfig();
  if (!cfg) {
    console.error("[contact] Microsoft 365 mail is not configured; submission not delivered.");
    return NextResponse.json(
      { error: `Our form is offline right now. Please email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}.` },
      { status: 503 }
    );
  }

  const e = {
    name: escapeHtml(data.name),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone || "Not given"),
    company: escapeHtml(data.company || "Not given"),
    service: escapeHtml(data.service || "Not selected"),
    message: escapeHtml(data.message).replace(/\n/g, "<br>"),
  };

  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#515f58;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0;color:#0f1d17">${v}</td></tr>`;

  const internalHtml = `<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.55">
<p style="margin:0 0 12px">New enquiry from <strong>erpbizapps.com</strong>. Reply to this email to answer ${e.name} directly.</p>
<table style="border-collapse:collapse">${row("Name", e.name)}${row("Email", `<a href="mailto:${e.email}">${e.email}</a>`)}${row(
    "Phone",
    e.phone
  )}${row("Company", e.company)}${row("Interested in", e.service)}</table>
<p style="margin:16px 0 4px;color:#515f58">Message</p>
<div style="border-left:1px solid #c7d3cc;padding-left:12px;color:#0f1d17">${e.message}</div>
<p style="margin:16px 0 0;color:#515f58;font-size:13px">Sent ${new Date().toUTCString()}</p></div>`;

  /* Fixed text only: nothing the visitor typed is echoed, so the form can't be used to
     send someone else's content from our domain to an arbitrary address. */
  const ackHtml = `<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0f1d17">
<p>Hello,</p>
<p>Thanks for contacting ERP Biz Apps. We've received your message and someone from our team will reply within one business day.</p>
<p>If it's urgent, call us at ${escapeHtml(CONTACT_PHONE)}. If you didn't send a message through erpbizapps.com, you can ignore this email.</p>
<p>${escapeHtml(SITE_LEGAL_NAME)}<br><a href="https://erpbizapps.com">erpbizapps.com</a></p></div>`;

  try {
    await sendMail({
      subject: `Website enquiry: ${data.name}${data.company ? ` (${data.company})` : ""}`,
      html: internalHtml,
      to: cfg.to,
      replyTo: { address: data.email, name: data.name },
    });
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    return NextResponse.json(
      { error: `We couldn't send that just now. Please email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}.` },
      { status: 502 }
    );
  }

  // The visitor's copy is a courtesy; never fail the request because of it.
  try {
    await sendMail({
      subject: "We received your message | ERP Biz Apps",
      html: ackHtml,
      to: [data.email],
    });
  } catch (err) {
    console.warn("[contact] acknowledgement failed:", err);
  }

  return ok();
}
