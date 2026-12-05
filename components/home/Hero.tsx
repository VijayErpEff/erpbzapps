import type { CSSProperties } from "react";
import Button from "@/components/ui/Button";
import { MicrosoftLogo, SalesforceLogo } from "@/components/svg/PartnerLogos";

type Entry = {
  ref: string;
  bc: string;
  sf: string;
  status: "posted" | "held";
  note?: string;
};

/* Example data only: what a morning sync run between the two systems looks like. */
const entries: Entry[] = [
  { ref: "C00050", bc: "Customer · Coastal Supply", sf: "Account updated", status: "posted" },
  { ref: "SO-1043", bc: "Sales order · 6 lines", sf: "Opportunity won → order", status: "posted" },
  { ref: "1928-S", bc: "Item · unit price", sf: "Product price updated", status: "posted" },
  { ref: "CT-0071", bc: "Contact · phone", sf: "Both sides changed", status: "held", note: "Kept for review" },
];

function LedgerSheet() {
  return (
    <figure aria-labelledby="hero-sheet-caption">
      <div className="relative">
      {/* The sheet underneath, slightly askew, like a stack of posted runs */}
      <div
        className="hidden md:block absolute inset-0 translate-x-3 translate-y-3 rotate-[1.6deg] rounded-lg bg-brand-100 border border-brand-200"
        aria-hidden="true"
      />
      <div className="relative bg-surface border border-line rounded-lg shadow-sheet overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-line">
          <div className="flex items-center gap-2">
            <MicrosoftLogo size={22} />
            <span className="text-muted text-caption" aria-hidden="true">
              ⇄
            </span>
            <SalesforceLogo size={22} />
          </div>
          <p className="text-micro text-muted tabular">Sync run 0412 · 07:30</p>
        </div>

        <table className="w-full text-caption">
          <caption id="hero-sheet-caption" className="sr-only">
            Example sync run between Business Central and Salesforce: three records posted, one held for review,
            and a prepayment invoice applied to a sales order.
          </caption>
          <thead>
            <tr className="text-left text-micro text-muted">
              <th scope="col" className="font-medium pl-5 py-2 w-[22%]">
                Ref
              </th>
              <th scope="col" className="font-medium py-2">
                Business Central
              </th>
              <th scope="col" className="font-medium py-2 hidden sm:table-cell">
                Salesforce
              </th>
              <th scope="col" className="font-medium pr-5 py-2 text-right">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e, i) => (
              <tr
                key={e.ref}
                className={`post-in border-t border-line ${e.status === "held" ? "bg-copper-100/60" : ""}`}
                style={{ "--i": i } as CSSProperties}
              >
                <td className="pl-5 py-3 font-semibold text-ink tabular whitespace-nowrap">{e.ref}</td>
                <td className="py-3 text-ink-soft pr-3">{e.bc}</td>
                <td className="py-3 text-ink-soft pr-3 hidden sm:table-cell">{e.sf}</td>
                <td className="pr-5 py-3 text-right whitespace-nowrap">
                  {e.status === "posted" ? (
                    <span className="inline-flex items-center gap-1.5 text-success font-semibold">
                      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Posted
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-copper-600 font-semibold" title={e.note}>
                      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M6 2v5M6 9.4v.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                      Held
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* A prepayment, applied, with the balance double-ruled the way a ledger closes */}
        <div className="post-in border-t-2 border-ink px-5 pt-4 pb-5 bg-wash/60" style={{ "--i": 4 } as CSSProperties}>
          <div className="flex items-baseline justify-between gap-4 text-caption">
            <span className="text-ink-soft">
              <span className="font-semibold text-ink tabular">PPI-2211</span> · prepayment, 30% of SO-1043
            </span>
            <span className="tabular text-ink">4,200.00</span>
          </div>
          <div className="flex items-baseline justify-between gap-4 text-caption mt-1.5">
            <span className="text-ink-soft">Applied to first partial invoice</span>
            <span className="tabular text-ink">−1,400.00</span>
          </div>
          <div className="flex items-baseline justify-between gap-4 mt-3">
            <span className="text-caption font-semibold text-ink">Prepayment remaining</span>
            <span className="tabular font-display font-extrabold text-title text-ink double-rule pb-0.5">2,800.00</span>
          </div>
        </div>
      </div>
      </div>
      <figcaption className="mt-6 text-micro text-muted">Example data. Your records, your field names.</figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 overflow-x-clip">
      {/* Ruled ledger paper fading out behind the copy */}
      <div
        className="absolute inset-x-0 top-16 h-[520px] ruled pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_45%,transparent)]"
        aria-hidden="true"
      />

      <div className="container-wide relative grid gap-14 lg:grid-cols-12 lg:gap-10 items-start">
        <div className="lg:col-span-7 lg:pt-6">
          <h1 className="text-display-xl text-ink max-w-[14ch]">
            Business Central and Salesforce, <span className="mark mark-animate">in balance.</span>
          </h1>

          <p className="text-body-lg text-ink-soft mt-7 max-w-[54ch]">
            We implement Microsoft Dynamics 365 Business Central and Salesforce for small and mid-size companies,
            connect the two so orders, customers and invoices agree, and build the Business Central apps the standard
            product leaves out.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/contact" size="lg">
              Book a working session
            </Button>
            <Button href="/products" variant="ghost">
              See our two apps
            </Button>
          </div>

          <dl className="mt-14 max-w-xl border-t border-ink text-caption">
            {[
              ["Implement", "Business Central and Salesforce, set up around how you invoice and ship"],
              ["Connect", "Two-way sync of records, documents with lines, and files"],
              ["Extend", "Prepayments, custom AL extensions, reporting"],
            ].map(([term, desc]) => (
              <div key={term} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3 border-b border-line">
                <dt className="font-semibold text-ink">{term}</dt>
                <dd className="text-ink-soft">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The sheet leans out past the grid on large screens and overlaps the next section */}
        <div className="lg:col-span-5 lg:mr-[-4vw] xl:mr-[-6vw] lg:-mb-28 relative z-10">
          <LedgerSheet />
        </div>
      </div>
    </section>
  );
}
