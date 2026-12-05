/**
 * System monograms. ERP Biz Apps is not a Microsoft or Salesforce partner, so the
 * site never shows their logos. Business Central and Salesforce are represented by
 * neutral monogram tiles in the site palette: green = Business Central, copper = Salesforce.
 * Export names are kept from the old logo components so call sites keep working.
 */

type MarkProps = { size?: number; className?: string };

function Monogram({ size = 20, className = "", letters, tone }: MarkProps & { letters: string; tone: "bc" | "sf" }) {
  const fill = tone === "bc" ? "var(--c-brand-600)" : "var(--c-copper-500)";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="4" fill={fill} />
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        letterSpacing="-0.3"
        fill="var(--c-canvas)"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {letters}
      </text>
    </svg>
  );
}

/** Business Central monogram */
export function MicrosoftLogo(props: MarkProps) {
  return <Monogram {...props} letters="BC" tone="bc" />;
}

/** Salesforce monogram */
export function SalesforceLogo(props: MarkProps) {
  return <Monogram {...props} letters="SF" tone="sf" />;
}

export const BusinessCentralMark = MicrosoftLogo;
export const SalesforceMark = SalesforceLogo;

/** Monogram + product name, for labels in diagrams */
export function BusinessCentralLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <MicrosoftLogo size={22} />
      <span className="text-caption font-semibold text-ink">Business Central</span>
    </span>
  );
}

export function SalesforceLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <SalesforceLogo size={22} />
      <span className="text-caption font-semibold text-ink">Salesforce</span>
    </span>
  );
}
