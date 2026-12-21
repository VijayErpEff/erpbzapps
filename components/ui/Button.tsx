import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  /** primary: green fill. secondary: ruled outline. ghost: text link.
   *  mark: highlighter fill, for dark green sections. dark: ink fill. */
  variant?: "primary" | "secondary" | "ghost" | "mark" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  /** Accessible label while loading, e.g. "Sending" */
  loadingLabel?: string;
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 font-semibold rounded-md select-none " +
  "transition-[background-color,border-color,color,transform,box-shadow] duration-fast ease-out " +
  "active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-[3px] " +
  "disabled:cursor-not-allowed aria-disabled:cursor-not-allowed";

const variants = {
  primary:
    "bg-brand-600 text-canvas hover:bg-brand-700 active:bg-brand-800 " +
    "shadow-[inset_0_-2px_0_oklch(var(--brand-800))] active:shadow-none " +
    "focus-visible:outline-brand-700 disabled:bg-line-strong disabled:text-ink-soft disabled:shadow-none",
  secondary:
    "bg-surface text-ink border border-line-strong hover:border-ink hover:bg-wash active:bg-line/60 " +
    "focus-visible:outline-brand-700 disabled:text-muted disabled:border-line disabled:bg-surface",
  ghost:
    "text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 hover:decoration-brand-700 " +
    "active:text-brand-900 focus-visible:outline-brand-700 disabled:text-muted disabled:no-underline px-1",
  mark:
    "bg-mark text-ink hover:bg-mark-strong active:bg-mark-strong active:shadow-[inset_0_2px_0_oklch(var(--ink)/0.15)] " +
    "focus-visible:outline-mark disabled:bg-brand-700 disabled:text-brand-300",
  dark:
    "bg-ink text-canvas hover:bg-ink-soft active:bg-ink focus-visible:outline-ink " +
    "disabled:bg-line-strong disabled:text-ink-soft",
};

const sizes = {
  sm: "px-4 min-h-[44px] text-caption",
  md: "px-5 min-h-[48px] text-body",
  lg: "px-7 min-h-[54px] text-body-lg",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  onClick,
  loading = false,
  disabled = false,
  loadingLabel,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${variant === "ghost" ? "min-h-[44px]" : sizes[size]} ${className}`;

  const content = loading ? (
    <>
      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" className="opacity-25" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span>{loadingLabel ?? children}</span>
    </>
  ) : (
    children
  );

  if (href && !disabled && !loading) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`${cls} ${loading ? "cursor-progress" : ""}`}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {content}
    </button>
  );
}
