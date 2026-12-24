# Security

## Assets
- Mail service credentials (hosting environment variables).
- Enquiry details sent by visitors.
- The domain's reputation as a mail sender.
- The pages the AppSource listings link to.

## Trust boundaries
- Browser to the contact endpoint: all input is untrusted.
- Server to the Microsoft 365 mail service.
- This repository is public. Anything committed is published.

## What we care about
- No secrets in code or history.
- Visitor input is length-limited and escaped before it goes into mail.
- The confirmation mail carries fixed text only.
- The mail identity has the least access that works.

## What we accept
- Lightweight spam filtering with no CAPTCHA.
- No login and no database: there is nothing to sign in to.

## Reporting
Email the contact address shown on the site. Do not open a public issue.
