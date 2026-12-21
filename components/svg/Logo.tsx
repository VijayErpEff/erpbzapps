import { useId } from "react";

type LogoProps = {
  className?: string;
  size?: number;
  /** color: on light backgrounds. reverse: on dark green backgrounds. */
  variant?: "color" | "reverse";
};

/*
 * ERP Biz Apps "The Stack": three isometric layers for ERP (Business Central),
 * CRM (Salesforce) and custom development, unified into one platform.
 * Each layer has a light top face and two shaded sides; the gradients run the
 * full height so the colour deepens from the top layer to the bottom one.
 */
const palettes = {
  color: {
    t: ["var(--c-brand-300)", "var(--c-brand-400)"],
    l: ["var(--c-brand-500)", "var(--c-brand-600)"],
    r: ["var(--c-brand-700)", "var(--c-brand-800)"],
    edge: "var(--c-canvas)",
  },
  reverse: {
    t: ["var(--c-canvas)", "var(--c-brand-100)"],
    l: ["var(--c-brand-200)", "var(--c-brand-300)"],
    r: ["var(--c-brand-400)", "var(--c-brand-500)"],
    edge: "var(--c-canvas)",
  },
};

export default function Logo({ className = "", size = 32, variant = "color" }: LogoProps) {
  // useId keeps gradient IDs identical on server and client, and unique per instance.
  const id = `logo${useId().replace(/:/g, "")}`;
  const p = palettes[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {(["t", "l", "r"] as const).map((face) => (
          <linearGradient key={face} id={`${id}${face}`} x1="20" y1="2" x2="20" y2="39" gradientUnits="userSpaceOnUse">
            <stop stopColor={p[face][0]} />
            <stop offset="1" stopColor={p[face][1]} />
          </linearGradient>
        ))}
      </defs>

      {/* Layer 1: ERP */}
      <path d="M20 2 L31 6 L20 10 L9 6Z" fill={`url(#${id}t)`} />
      <path d="M9 6 L20 10 L20 13 L9 9Z" fill={`url(#${id}l)`} />
      <path d="M20 10 L31 6 L31 9 L20 13Z" fill={`url(#${id}r)`} />

      {/* Layer 2: CRM */}
      <path d="M20 15 L31 19 L20 23 L9 19Z" fill={`url(#${id}t)`} />
      <path d="M9 19 L20 23 L20 26 L9 22Z" fill={`url(#${id}l)`} />
      <path d="M20 23 L31 19 L31 22 L20 26Z" fill={`url(#${id}r)`} />

      {/* Layer 3: custom development */}
      <path d="M20 28 L31 32 L20 36 L9 32Z" fill={`url(#${id}t)`} />
      <path d="M9 32 L20 36 L20 39 L9 35Z" fill={`url(#${id}l)`} />
      <path d="M20 36 L31 32 L31 35 L20 39Z" fill={`url(#${id}r)`} />

      {/* Top-edge highlights */}
      <path d="M9 6 L20 2 L31 6" stroke={p.edge} strokeWidth="0.5" opacity="0.35" />
      <path d="M9 19 L20 15 L31 19" stroke={p.edge} strokeWidth="0.5" opacity="0.25" />
      <path d="M9 32 L20 28 L31 32" stroke={p.edge} strokeWidth="0.5" opacity="0.18" />
    </svg>
  );
}
