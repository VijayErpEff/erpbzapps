# Design

The direction and voice are in [../PRODUCT.md](../PRODUCT.md). This is what the code uses.

## Colour
OKLCH channels in `app/globals.css`, mapped to Tailwind names in `tailwind.config.ts`.
- `brand-50..950`: ledger green, hue 158. Primary is `brand-600`.
- `copper-*`: second voice in illustrations.
- `mark`, `mark-strong`: highlighter yellow. Behind ink only, never text on light.
- `canvas`, `surface`, `wash`, `line`, `muted`, `ink-soft`, `ink`: green-tinted neutrals.
- `success`, `warning`, `danger`.

## Type
- Archivo (display, `wdth` axis) for page titles. Public Sans for everything else.
- Scale in `tailwind.config.ts`: `display-xl`, `display`, `display-sm`, `headline`, `title`,
  `body-lg`, `body`, `caption`, `micro`. Tables use tabular figures.

## Shape and layout
- Small radii (3 to 16px). Hairline rules, not floating shadows.
- Containers: `container-main`, `container-wide`, `container-narrow`.
- Ledger motifs: `.mark`, `.ruled`, `.double-rule`. Curved media frames: `.clip-arch`, `.clip-leaf`.

## Motion
- `--dur-fast` 150ms, `--dur-base` 240ms, `--dur-slow` 400ms, `--ease-out`.
- Reveals hide content only when `<html>` has `.js`. Reduced motion turns them off.
- To confirm: the homepage also has looping overlays and video. PRODUCT.md asks for one
  load moment. Which is current?

## Components
`components/ui/Button.tsx` holds the variants and states. Reuse it.
