# Deploying erpbizapps.com

Hosting: **Netlify**. DNS: stays at **GoDaddy**. Email: **Microsoft 365** (unchanged).
The contact form sends through **Microsoft Graph** from your own mailbox.

Do the steps in order. Nothing here touches your email records.

---

## 1. Create the sending mailbox (Microsoft 365 admin, 5 min)

The site shows `info@erpbizapps.com`. Graph can only send from a **real mailbox**, not an alias.
Today the tenant has `smanda@` with aliases `support@`, `privacy@`, `security@`; there is no `info@`.

1. Microsoft 365 admin center → **Teams & groups → Shared mailboxes → Add a shared mailbox**.
   Name `ERP Biz Apps Info`, email `info@erpbizapps.com`. Shared mailboxes need no license.
2. Add yourself (and anyone who answers enquiries) as a member, so it shows up in Outlook.

## 2. Register the app that sends mail (Entra ID, 10 min)

1. https://entra.microsoft.com → **App registrations → New registration**.
   Name `erpbizapps-website-mailer`, single tenant, no redirect URI. Register.
2. Note the **Application (client) ID** and **Directory (tenant) ID**.
3. **Certificates & secrets → New client secret**, 24 months. Copy the **Value** now (shown once).
   Put a calendar reminder for the expiry date.
4. **Do not add Mail.Send under API permissions.** A tenant-wide Mail.Send grant lets the app send as
   *any* mailbox and overrides the scoping in step 3. The permission is granted in Exchange instead.
5. **Enterprise applications** → open `erpbizapps-website-mailer` → note its **Object ID**
   (the enterprise app's object ID, not the app registration's).

> **Shortcut for steps 1 and 3:** `scripts/setup-m365-mailer.ps1 -AppId <client id>` does both
> (and moves `info@` off another mailbox if it was an alias there). `scripts/check-m365-mailer.ps1`
> is a read-only check. Both run in Windows PowerShell.

## 3. Let it send from info@ only (Exchange Online PowerShell, 5 min)

Uses Exchange [RBAC for Applications](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac).

```powershell
Install-Module ExchangeOnlineManagement   # once
Connect-ExchangeOnline -UserPrincipalName smanda@erpbizapps.com

$appId    = "<Application (client) ID>"
$objectId = "<Enterprise application Object ID>"

New-ServicePrincipal -AppId $appId -ObjectId $objectId -DisplayName "erpbizapps-website-mailer"

New-ManagementScope -Name "Website mailer - info only" `
  -RecipientRestrictionFilter "PrimarySmtpAddress -eq 'info@erpbizapps.com'"

New-ManagementRoleAssignment -App $appId -Role "Application Mail.Send" `
  -CustomResourceScope "Website mailer - info only"

# Check: InScope should be True for info@ and False for anyone else
Test-ServicePrincipalAuthorization -Identity $appId -Resource info@erpbizapps.com
Test-ServicePrincipalAuthorization -Identity $appId -Resource smanda@erpbizapps.com
```

Changes can take up to an hour to apply.

## 4. Create the Netlify site (10 min)

1. https://app.netlify.com → **Add new site → Import an existing project → GitHub** →
   `VijayErpEff/erpbzapps`. Branch: `main`. Netlify reads `netlify.toml`; leave the build settings as shown.
2. **Site configuration → Environment variables**, add (scope: Builds + Functions, all deploy contexts):

   | Key | Value |
   |---|---|
   | `M365_TENANT_ID` | Directory (tenant) ID |
   | `M365_CLIENT_ID` | Application (client) ID |
   | `M365_CLIENT_SECRET` | Client secret value (mark as secret) |
   | `MAIL_FROM` | `info@erpbizapps.com` |
   | `MAIL_TO` | `info@erpbizapps.com` (comma-separate to add people) |

3. Deploy. Open the `*.netlify.app` URL and send a test through `/contact`. You should get the enquiry
   in `info@` and a confirmation at the address you typed. If the variables are missing, the form says
   it is offline and shows the email and phone instead of pretending to send.

## 5. Point the domain at Netlify (GoDaddy, 10 min + propagation)

In Netlify: **Domain management → Add a domain** → `erpbizapps.com`, and add `www.erpbizapps.com`.
Set `erpbizapps.com` as the primary domain (the site's canonical URLs and the AppSource manifests use it).

In GoDaddy: **My Products → erpbizapps.com → DNS**.

1. If **Forwarding** is turned on for the domain, remove it first. The current A records
   (`3.33.130.190`, `15.197.148.33`) are GoDaddy's forwarding/parking servers.
2. Edit records:

   | Type | Name | Value | Action |
   |---|---|---|---|
   | A | `@` | `75.2.60.5` | Replace both existing `@` A records with this **one** record |
   | CNAME | `www` | `<your-site>.netlify.app` | Replace the current value `@` |
   | AAAA | `@` | | Delete if any exist (Netlify's load balancer is IPv4 only) |

3. **Leave these alone.** They run your email:
   `MX @ → erpbizapps-com.mail.protection.outlook.com`, `TXT @` (`MS=…` and `v=spf1 include:spf.protection.outlook.com -all`),
   `CNAME autodiscover`, `TXT _dmarc`.

Netlify issues the HTTPS certificate automatically once DNS resolves (minutes to a few hours, up to 48).
Value source: [Netlify, configure external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/).

## 6. Turn on DKIM for Microsoft 365 (recommended, 10 min)

Your DMARC policy is `p=quarantine`, but DKIM is not set up (no `selector1._domainkey` record). Mail sent by
the website and by you is currently authenticated by SPF alone. Add DKIM so it is signed too:

1. https://security.microsoft.com → **Email & collaboration → Policies → Threat policies → Email authentication settings → DKIM**
   → `erpbizapps.com`. It shows two CNAME values.
2. In GoDaddy add `CNAME selector1._domainkey` and `CNAME selector2._domainkey` with exactly those values.
3. Back in Defender, switch **Sign messages for this domain with DKIM signatures** on.

## 7. After go-live

- Check these load (AppSource reviewers open them):
  `https://erpbizapps.com/products/prepayments`, `/privacy` (redirects to `/privacy-policy`), `/eula`,
  `/help/prepayments/`, `/products/salesforce-integration`, `/help/salesforce-integration`.
- Retire the Vercel project so there aren't two copies of the site.
- Submit `https://erpbizapps.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Local development

```bash
npm ci
cp .env.example .env.local   # fill in to test real sending; leave blank to test the offline path
npm run dev
```
