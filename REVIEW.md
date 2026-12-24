# Review rules

Start with the count: "N findings". If there are none, write "No findings".

## What failure looks like here
- An AppSource URL breaks: /products/*, /help/*, /privacy, /eula.
- The contact form reports success when nothing was sent, or echoes visitor text in the confirmation mail.
- Copy claims partnership, clients, ratings or results that PRODUCT.md does not allow.
- A secret, client name or internal detail lands in this public repo.
- Raw hex in a component, or a default font as the brand face.
- Missing focus state, unlabelled input, target under 44px, motion with no reduced-motion path.

## Skip
- package-lock.json, public/ media, .next/, node_modules/

## Evidence
- Every finding names a file and line, and says what goes wrong for a visitor or the owner.
- A claim about behaviour needs a command and its output, or a screenshot.
- Unproven worries are labelled "To confirm".

## Limits
- At most 5 nits. Put real bugs first.
