/*
 * Animated overlays that sit on top of the stock clips. They are stylised illustrations of
 * Business Central and Salesforce with sample data, not product screenshots, and they are
 * labelled as such. All motion is CSS; MediaStage pauses it off screen, on request, and
 * under prefers-reduced-motion (where each overlay shows its end state).
 */

const card = "rounded-lg bg-surface text-ink shadow-elevated";
const head = "flex items-center gap-2 border-b border-line px-3 py-2 text-micro font-semibold text-ink-soft";

function Pill({ tone, className = "", children }: { tone: "brand" | "mark" | "copper" | "muted"; className?: string; children: React.ReactNode }) {
  const tones = {
    brand: "bg-brand-100 text-brand-800",
    mark: "bg-mark text-ink",
    copper: "bg-copper-100 text-ink",
    muted: "bg-wash text-ink-soft",
  };
  return <span className={`inline-flex w-max items-center rounded-full px-2 py-0.5 text-micro font-semibold ${tones[tone]} ${className}`}>{children}</span>;
}

/** Row overlay: a trial migration checklist ticking through. */
export function MigrationCard() {
  const items = ["Customers and vendors", "Items and prices", "Open invoices and bills", "Opening balances, reconciled", "GP history to a searchable archive"];
  return (
    <div className={`${card} absolute bottom-[8%] left-[6%] w-[78%] sm:w-[62%]`}>
      <p className={head}>
        <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
        Trial migration · sandbox
      </p>
      <ul className="space-y-1.5 px-3 py-3 text-[0.8125rem]">
        {items.map((t, i) => (
          <li key={t} className="tick flex items-center gap-2" style={{ animationDelay: `${i * 0.9}s` }}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="flex-none">
              <circle cx="8" cy="8" r="7.5" className="fill-brand-600" />
              <path d="M4.5 8.2l2.2 2.2 4.8-4.8" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="stroke-canvas" />
            </svg>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Row overlay: the record pairs our Salesforce Integration app syncs. */
export function PairsCard() {
  const pairs = [
    ["Customer", "Account", "both"],
    ["Item", "Product", "right"],
    ["Credit limit", "Account field", "right"],
    ["Sales order", "Won opportunity", "left"],
  ] as const;
  return (
    <div className={`${card} absolute bottom-[8%] right-[6%] w-[84%] sm:w-[66%]`}>
      <p className={`${head} justify-between`}>
        <span>Business Central</span>
        <span>Salesforce</span>
      </p>
      <ul className="px-3 py-2 text-[0.8125rem]">
        {pairs.map(([bc, sf, dir], i) => (
          <li key={bc} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-line py-1.5 last:border-b-0">
            <span>{bc}</span>
            <span className="flow-line flow-line--light" style={{ ["--flow-delay" as string]: `${i * 400}ms` }}>
              {dir !== "left" && <span className="flow-dot flow-dot--right" />}
              {dir !== "right" && <span className="flow-dot flow-dot--left" />}
              <span className="flow-head flow-head--right" data-on={dir !== "left"} />
              <span className="flow-head flow-head--left" data-on={dir !== "right"} />
            </span>
            <span className="text-right">{sf}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Row overlay: an order email becomes a draft order a person approves. */
export function AgentCard() {
  return (
    <div className="absolute bottom-[8%] left-[6%] w-[84%] space-y-2 sm:w-[64%]">
      <div className={`${card} tick px-3 py-2.5 text-[0.8125rem]`} style={{ animationDelay: "0s" }}>
        <p className="text-micro font-semibold text-ink-soft">Email from a customer</p>
        <p className="mt-0.5">&ldquo;Please send 40 cases of the frozen dumplings next Tuesday.&rdquo;</p>
      </div>
      <div className={`${card} tick ml-6 flex items-center justify-between gap-2 px-3 py-2.5 text-[0.8125rem]`} style={{ animationDelay: "1.2s" }}>
        <span>Sales Order Agent drafted an order</span>
        <Pill tone="copper">Draft</Pill>
      </div>
      <div className={`${card} tick ml-12 flex items-center justify-between gap-2 px-3 py-2.5 text-[0.8125rem]`} style={{ animationDelay: "2.4s" }}>
        <span>Checked by your team</span>
        <Pill tone="brand">Approved</Pill>
      </div>
    </div>
  );
}

/** Row overlay: the Business Central areas most clients need set up properly. */
export function FitCard() {
  const areas = ["Warehouse picks and bins", "Lot and serial tracking", "Production orders", "EDI", "Sales tax", "Bank and check files"];
  return (
    <div className={`${card} absolute bottom-[8%] right-[6%] w-[80%] sm:w-[58%]`}>
      <p className={head}>
        <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
        Set up in Business Central
      </p>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 px-3 py-3 text-[0.8125rem]">
        {areas.map((a, i) => (
          <li key={a} className="tick" style={{ animationDelay: `${i * 0.6}s` }}>{a}</li>
        ))}
      </ul>
    </div>
  );
}
