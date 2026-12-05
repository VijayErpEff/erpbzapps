import type { Config } from "tailwindcss";

/**
 * Every color resolves to a CSS variable defined in app/globals.css.
 * Variables hold raw OKLCH channels ("L C H") so Tailwind's /<alpha> modifiers work.
 */
const tone = (name: string) => `oklch(var(--${name}) / <alpha-value>)`;

const ramp = (prefix: string, steps: number[]) =>
  Object.fromEntries(steps.map((s) => [s, tone(`${prefix}-${s}`)]));

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: ramp("brand", [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
        copper: ramp("copper", [100, 400, 500, 600]),
        mark: { DEFAULT: tone("mark"), strong: tone("mark-strong") },
        canvas: tone("canvas"),
        surface: tone("surface"),
        wash: tone("wash"),
        line: { DEFAULT: tone("line"), strong: tone("line-strong") },
        muted: tone("muted"),
        "ink-soft": tone("ink-soft"),
        ink: tone("ink"),
        success: tone("success"),
        warning: tone("warning"),
        danger: tone("danger"),
      },
      fontFamily: {
        sans: ["var(--font-text)", "ui-sans-serif", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["var(--font-display)", "var(--font-text)", "Arial", "sans-serif"],
      },
      /* Modular scale, ~1.25 between text steps, wider jumps for display. */
      fontSize: {
        "display-xl": ["clamp(2.5rem, 3.4vw + 1.25rem, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "800" }],
        display: ["clamp(2.125rem, 2.4vw + 1.1rem, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em", fontWeight: "800" }],
        "display-sm": ["clamp(1.75rem, 1.5vw + 1.1rem, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "750" }],
        headline: ["clamp(1.3125rem, 0.6vw + 1.1rem, 1.625rem)", { lineHeight: "1.2", letterSpacing: "-0.012em", fontWeight: "700" }],
        title: ["1.25rem", { lineHeight: "1.3", letterSpacing: "-0.008em", fontWeight: "650" }],
        "body-lg": ["1.1875rem", { lineHeight: "1.6", fontWeight: "400" }],
        body: ["1rem", { lineHeight: "1.62", fontWeight: "400" }],
        caption: ["0.875rem", { lineHeight: "1.5", fontWeight: "400" }],
        micro: ["0.75rem", { lineHeight: "1.4", fontWeight: "500" }],
      },
      spacing: {
        section: "clamp(4.5rem, 9vw, 8rem)",
        "section-sm": "clamp(3rem, 6vw, 4.5rem)",
      },
      maxWidth: {
        container: "1120px",
        narrow: "680px",
        wide: "1280px",
        prose: "68ch",
      },
      /* Forms, not pills: small radii throughout. */
      borderRadius: {
        sm: "3px",
        DEFAULT: "4px",
        md: "6px",
        lg: "8px",
        xl: "10px",
        "2xl": "12px",
        "3xl": "14px",
        "4xl": "16px",
      },
      boxShadow: {
        card: "0 1px 0 oklch(var(--ink) / 0.04)",
        "card-hover": "0 10px 24px -12px oklch(var(--ink) / 0.22)",
        elevated: "0 24px 48px -24px oklch(var(--ink) / 0.35), 0 0 0 1px oklch(var(--line))",
        sheet: "0 1px 0 oklch(var(--line)), 0 30px 60px -30px oklch(var(--brand-900) / 0.35)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
        in: "cubic-bezier(0.55, 0, 1, 0.45)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "240ms",
        slow: "400ms",
      },
      zIndex: {
        dropdown: "30",
        sticky: "40",
        overlay: "45",
        nav: "50",
        modal: "60",
        toast: "70",
      },
    },
  },
  plugins: [],
};
export default config;
