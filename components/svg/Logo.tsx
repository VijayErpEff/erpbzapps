type LogoProps = {
  className?: string;
  size?: number;
  /** color: green tile. reverse: for dark green backgrounds. */
  variant?: "color" | "reverse";
};

/**
 * ERP Biz Apps mark: two posted ledger lines over a double rule,
 * the accountant's sign for a balanced total.
 */
export default function Logo({ className = "", size = 32, variant = "color" }: LogoProps) {
  const tile = variant === "color" ? "var(--c-brand-600)" : "var(--c-canvas)";
  const ink = variant === "color" ? "var(--c-canvas)" : "var(--c-brand-700)";
  const rule = variant === "color" ? "var(--c-mark)" : "var(--c-brand-500)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="6" fill={tile} />
      <rect x="7" y="7.5" width="18" height="2.75" rx="0.5" fill={ink} />
      <rect x="7" y="13" width="11" height="2.75" rx="0.5" fill={ink} opacity="0.72" />
      <rect x="7" y="19.75" width="18" height="2" rx="0.5" fill={rule} />
      <rect x="7" y="23.75" width="18" height="2" rx="0.5" fill={rule} />
    </svg>
  );
}
