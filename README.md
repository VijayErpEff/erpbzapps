# erpbizapps.com

Website for ERP Business Apps, LLC: Business Central and Salesforce services, and the publisher site
for our Business Central apps on Microsoft AppSource.

Next.js 14 (App Router), Tailwind CSS, hosted on Netlify. Contact form email goes through Microsoft 365
via Microsoft Graph.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build
```

- **Deploying, DNS and email setup:** [DEPLOY.md](DEPLOY.md)
- **Brand, voice and content rules:** [PRODUCT.md](PRODUCT.md). Read before changing copy. In short:
  no testimonials, ratings, stats, partner badges or client names unless they are real and approved.
- **Design tokens:** `app/globals.css` (OKLCH variables) and `tailwind.config.ts`. Use the token classes
  (`bg-brand-600`, `text-ink-soft`, `border-line`…), never raw hex. Fonts: Archivo (display) and
  Public Sans (text), loaded with `next/font`.

## URLs the AppSource apps depend on

The app manifests link to these. Don't rename or remove them:

| App | URL |
|---|---|
| ERP Prepayments | `/products/prepayments`, `/help/prepayments/`, `/privacy`, `/eula` |
| Salesforce Integration | `/products/salesforce-integration`, `/help/salesforce-integration` |
