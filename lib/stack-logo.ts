/* The stacked logo as a plain SVG string, for places that can't render React
   components or read CSS variables (ImageResponse icons and share images).
   Hex values mirror the --brand-* tokens in app/globals.css. */

const PALETTES = {
  color: { t: ["#85cda3", "#49a675"], l: ["#1e7c50", "#15633f"], r: ["#104f32", "#0a3b25"] },
  reverse: { t: ["#f6faf8", "#d9f3e2"], l: ["#b6e7c9", "#85cda3"], r: ["#49a675", "#1e7c50"] },
} as const;

const LAYERS = [0, 13, 26];

export function stackLogoDataUri(variant: keyof typeof PALETTES = "color") {
  const p = PALETTES[variant];
  const grad = (k: "t" | "l" | "r") =>
    `<linearGradient id="${k}" x1="20" y1="2" x2="20" y2="39" gradientUnits="userSpaceOnUse"><stop stop-color="${p[k][0]}"/><stop offset="1" stop-color="${p[k][1]}"/></linearGradient>`;
  const layer = (y: number) =>
    `<path d="M20 ${2 + y} L31 ${6 + y} L20 ${10 + y} L9 ${6 + y}Z" fill="url(#t)"/>` +
    `<path d="M9 ${6 + y} L20 ${10 + y} L20 ${13 + y} L9 ${9 + y}Z" fill="url(#l)"/>` +
    `<path d="M20 ${10 + y} L31 ${6 + y} L31 ${9 + y} L20 ${13 + y}Z" fill="url(#r)"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs>${grad("t")}${grad("l")}${grad("r")}</defs>${LAYERS.map(layer).join("")}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
