/**
 * Send mail through Microsoft 365 with the Microsoft Graph API (app-only auth).
 *
 * Needs an Entra ID app registration with the Mail.Send *application* permission,
 * admin-consented, and ideally scoped to the sending mailbox only (see DEPLOY.md).
 *
 * Env:
 *   M365_TENANT_ID      Directory (tenant) ID
 *   M365_CLIENT_ID      Application (client) ID
 *   M365_CLIENT_SECRET  Client secret value
 *   MAIL_FROM           Mailbox that sends, e.g. info@erpbizapps.com (must be a real
 *                       user or shared mailbox, not an alias)
 *   MAIL_TO             Where enquiries are delivered (comma-separated; defaults to MAIL_FROM)
 */

type Recipient = { emailAddress: { address: string; name?: string } };

export type MailMessage = {
  subject: string;
  html: string;
  to: string[];
  replyTo?: { address: string; name?: string };
};

export class MailConfigError extends Error {}

export function mailConfig() {
  const tenant = process.env.M365_TENANT_ID;
  const clientId = process.env.M365_CLIENT_ID;
  const secret = process.env.M365_CLIENT_SECRET;
  const from = process.env.MAIL_FROM;
  const to = (process.env.MAIL_TO || from || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!tenant || !clientId || !secret || !from || to.length === 0) return null;
  return { tenant, clientId, secret, from, to };
}

let cachedToken: { value: string; expires: number } | null = null;

async function getToken(cfg: NonNullable<ReturnType<typeof mailConfig>>) {
  if (cachedToken && cachedToken.expires > Date.now() + 60_000) return cachedToken.value;

  const res = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(cfg.tenant)}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: cfg.clientId,
      client_secret: cfg.secret,
      scope: "https://graph.microsoft.com/.default",
      grant_type: "client_credentials",
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Token request failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
  }
  const json = (await res.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: json.access_token, expires: Date.now() + json.expires_in * 1000 };
  return json.access_token;
}

export async function sendMail(msg: MailMessage) {
  const cfg = mailConfig();
  if (!cfg) throw new MailConfigError("Microsoft 365 mail is not configured");

  const token = await getToken(cfg);
  const toRecipients: Recipient[] = msg.to.map((address) => ({ emailAddress: { address } }));

  const res = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(cfg.from)}/sendMail`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      message: {
        subject: msg.subject,
        body: { contentType: "HTML", content: msg.html },
        toRecipients,
        ...(msg.replyTo ? { replyTo: [{ emailAddress: msg.replyTo }] } : {}),
      },
      saveToSentItems: true,
    }),
    cache: "no-store",
  });

  // Graph returns 202 Accepted with an empty body on success.
  if (res.status !== 202) {
    if (res.status === 401) cachedToken = null;
    throw new Error(`sendMail failed (${res.status}): ${(await res.text()).slice(0, 300)}`);
  }
}

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
