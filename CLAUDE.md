# ERP Biz Apps website

Marketing site for ERP Business Apps, LLC, and the publisher site for its Business
Central apps. This repo is PUBLIC. Keep secrets, client names and internal detail out.

## Stack
Next.js 14 (App Router), React 18, TypeScript, Tailwind 3, react-hook-form. Netlify.
Contact mail goes through Microsoft Graph.

## Layout
- `app/` pages; `app/api/contact/route.ts` form endpoint
- `components/` contact, home, layout, svg, ui
- `lib/` constants, Graph mail, media lists
- `app/globals.css` + `tailwind.config.ts` design tokens
- `scripts/` two PowerShell scripts for the Microsoft 365 mailbox

## Commands
`npm ci`, `npm run dev`, `npm run build`, `npm run lint`. There are no tests.

## Conventions
- Use token classes (`bg-brand-600`, `text-ink-soft`, `border-line`). No raw hex in components.
  Email HTML in the contact route is the exception.
- Fonts: Archivo (display) and Public Sans (text) via `next/font`.
- Interactive controls are at least 44px tall.
- Content stays visible without JavaScript.

## Goals and non-goals
- Goal: win consulting enquiries. Consulting leads; the apps come second.
- Non-goal: invented proof (testimonials, stats, partner badges, client names).

## Gotchas
- App manifests link to `/products/*`, `/help/*`, `/privacy` and `/eula`. Do not rename them.
- The company is not a Microsoft or Salesforce partner. Do not say or show that it is.
- Without the mail variables the form says it is offline. That is intended.

## Read next
[PRODUCT.md](PRODUCT.md), [DEPLOY.md](DEPLOY.md), [docs/DESIGN.md](docs/DESIGN.md),
[docs/SECURITY.md](docs/SECURITY.md), [REVIEW.md](REVIEW.md).
Prove a change with `.claude/skills/verify`.
