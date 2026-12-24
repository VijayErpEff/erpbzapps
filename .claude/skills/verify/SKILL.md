---
name: verify
description: Prove a change to the ERP Biz Apps website works. Use after editing pages, components, styles or the contact endpoint, before saying it is done.
---
# Verify

## 1. Install and build in a scratch copy
Never run npm install inside /mnt/c. The copy holds committed files only, so
commit first, or copy your changed files into it after the archive step.

```bash
D=/tmp/verify-erpbizapps; rm -rf $D; mkdir -p $D
git archive HEAD | tar -x -C $D    # run from the repo root
cd $D && npm ci
npx tsc --noEmit
npm run build
npm run lint
```
Expect exit 0 from tsc and build, and no lint warnings.

## 2. Smoke test
```bash
npx next start -p 4310 &
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4310/
curl -s -w ' %{http_code}\n' -H 'content-type: application/json' -d '{}' http://localhost:4310/api/contact
```
Expect 200 for the page and 400 for the empty post. With no mail variables, a complete
post returns 503. Never test with real mail credentials unless the owner asks.

## 3. Look at it (any UI change)
- Screenshot each changed page, plus / and /contact, at 390px and 1440px wide.
- Tab through it. Every control shows a visible focus ring and works by keyboard.
- Check contrast on any new colour pairing (4.5:1 text, 3:1 large text and controls).
- Turn on reduced motion. Nothing may be hidden or stuck.
- Stop the server by its PID when done.

## Report
Show the output and the screenshots. Do not just claim success. Say what you skipped.

## What has been run (2026-12-23)
npm ci, tsc --noEmit, npm run build, npm run lint and the smoke test passed in a scratch
copy (200 for the page, 400 for the empty post, 503 for a complete post with no mail set up).
Not run: screenshots, keyboard and contrast checks, real mail sending, a Netlify deploy.
