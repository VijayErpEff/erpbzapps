type SectionHeadingProps = {
  /** @deprecated Section eyebrows were removed site-wide; kept so old call sites compile. */
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Left-aligned by default. Center only short, standalone statements. */
  centered?: boolean;
  dark?: boolean;
  className?: string;
  as?: "h2" | "h3";
};

/**
 * Section title block. Static on purpose: headings are the scan path and
 * should never wait on a scroll observer to become visible.
 */
export default function SectionHeading({
  title,
  subtitle,
  centered = false,
  dark = false,
  className = "",
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      <Tag className={`text-display-sm ${dark ? "text-canvas" : "text-ink"}`}>{title}</Tag>
      {subtitle && (
        <p
          className={`text-body-lg mt-4 max-w-[60ch] ${centered ? "mx-auto" : ""} ${
            dark ? "text-brand-200" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
