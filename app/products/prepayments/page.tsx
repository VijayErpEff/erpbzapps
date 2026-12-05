import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import { AvailabilityBand, ProductJsonLd, SpecSheet } from "../_parts";

const DESCRIPTION =
  "ERP Prepayments for Microsoft Dynamics 365 Business Central: customer and vendor prepayment invoices, partial application across invoices, holds on unpaid orders, multi-currency and a full audit trail.";

export const metadata: Metadata = {
  title: "ERP Prepayments for Business Central",
  description: DESCRIPTION,
  alternates: { canonical: "https://erpbizapps.com/products/prepayments" },
};

/* Example order: 5,000.00 with a 25% deposit, invoiced in two partial shipments. */
const entries = [
  { doc: "PPI-1001", what: "Prepayment invoice, 25% of order", amount: "1,250.00", balance: "1,250.00", sign: "+" },
  { doc: "PMT-0417", what: "Customer payment applied", amount: "paid", balance: "1,250.00", sign: "" },
  { doc: "SI-2201", what: "Partial invoice 1, PIPA 50%", amount: "−500.00", balance: "750.00", sign: "−" },
  { doc: "SI-2214", what: "Partial invoice 2, remaining", amount: "−750.00", balance: "0.00", sign: "−" },
];

function LedgerSheet() {
  return (
    <figure className="relative">
      <div className="bg-surface border border-line rounded-lg shadow-sheet overflow-hidden">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4 border-b border-line bg-wash">
          <p className="text-caption">
            <span className="font-semibold text-ink">Sales order SO-1042</span>
            <span className="text-muted"> · Order 5,000.00</span>
          </p>
          <p className="text-micro font-semibold text-brand-800 bg-brand-100 rounded-sm px-2 py-1">Hold: Shipment Creation</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-caption min-w-[21rem]">
            <caption className="sr-only">Prepayment ledger for an example sales order</caption>
            <thead>
              <tr className="text-left text-muted">
                <th scope="col" className="font-medium px-3 sm:px-5 pt-4 pb-2">Document</th>
                <th scope="col" className="font-medium px-1.5 sm:px-2 pt-4 pb-2">Entry</th>
                <th scope="col" className="font-medium px-1.5 sm:px-2 pt-4 pb-2 text-right">Amount</th>
                <th scope="col" className="font-medium px-3 sm:px-5 pt-4 pb-2 text-right"><span className="sm:hidden">Balance</span><span className="hidden sm:inline">Prepmt. balance</span></th>
              </tr>
            </thead>
            <tbody className="tabular">
              {entries.map((e, i) => (
                <tr key={e.doc} className="border-t border-line post-in" style={{ "--i": i } as React.CSSProperties}>
                  <td className="px-3 sm:px-5 py-3 font-semibold text-ink whitespace-nowrap">{e.doc}</td>
                  <td className="px-1.5 sm:px-2 py-3 text-ink-soft">
                    {i === 2 ? <span className="bg-mark/70 px-1 -mx-1 rounded-sm text-ink">{e.what}</span> : e.what}
                  </td>
                  <td className={`px-1.5 sm:px-2 py-3 text-right whitespace-nowrap ${e.sign === "−" ? "text-ink" : e.amount === "paid" ? "text-success font-semibold" : "text-ink"}`}>
                    {e.amount}
                  </td>
                  <td className="px-3 sm:px-5 py-3 text-right text-ink whitespace-nowrap">{e.balance}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="px-3 sm:px-5 pt-4 pb-5 text-ink font-semibold">
                  Prepayment fully applied
                </td>
                <td className="px-3 sm:px-5 pt-4 pb-5 text-right">
                  <span className="inline-block double-rule font-display font-extrabold text-ink tabular pb-0.5">0.00</span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      <figcaption className="mt-3 text-micro text-muted">
        Example: a 25% deposit consumed across two partial invoices. Each line is an ERP Prepayment Ledger Entry.
      </figcaption>
    </figure>
  );
}

const flow = [
  { title: "Set the deposit", body: "Enter a percentage or an amount on the sales or purchase order, or let the Payment Terms fill it in." },
  { title: "Invoice it", body: "Create ERP Prepayment Invoice builds the document from the order, with its currency, dimensions and number series." },
  { title: "Hold until paid", body: "Block release, shipment or all posting while the prepayment is open. You choose per order, per payment term or as a default." },
  { title: "Apply the payment", body: "Apply the customer or vendor payment as usual. The prepayment ledger records it." },
  { title: "Deduct on the final invoice", body: "The prepayment comes off the final invoice as a negative line. Partial invoices take a percentage or the remaining balance." },
];

export default function PrepaymentsProductPage() {
  return (
    <>
      <ProductJsonLd name="ERP Prepayments" description={DESCRIPTION} url="https://erpbizapps.com/products/prepayments" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "ERP Prepayments" }]} />

      {/* Hero: 5/7 split, the ledger sheet overhangs the section below on large screens */}
      <section className="relative">
        <div className="container-wide pt-8 pb-16 lg:pb-0 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:pt-6">
            <p className="text-caption font-semibold text-brand-700">Business Central app · AR and AP</p>
            <h1 className="mt-3 text-display-xl text-ink">
              Deposits that <span className="mark mark-animate">post themselves</span> off the final invoice.
            </h1>
            <p className="mt-6 text-body-lg text-ink-soft max-w-[46ch]">
              ERP Prepayments handles customer and vendor prepayments in Business Central from the deposit invoice to the
              last partial shipment, and keeps a ledger of every step so month end reconciles.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" size="lg">
                Request a demo
              </Button>
              <Button href="/help/prepayments" variant="secondary" size="lg">
                Setup guide
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7 lg:translate-y-16 relative z-10">
            <LedgerSheet />
          </div>
        </div>
      </section>

      {/* The flow: a real sequence, so it's numbered */}
      <section className="bg-wash border-y border-line lg:pt-24" aria-labelledby="flow-title">
        <div className="container-wide py-section-sm">
          <h2 id="flow-title" className="text-display-sm text-ink max-w-[24ch]">
            From order to final invoice, inside the documents you already use
          </h2>
          <ol className="mt-10 grid gap-x-8 gap-y-0 md:grid-cols-2 lg:grid-cols-5 border-t-2 border-ink">
            {flow.map((s, i) => (
              <li key={s.title} className="pt-5 pb-6 border-b border-line lg:border-b-0">
                <span className="font-display font-extrabold text-headline text-brand-600 tabular" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-2 font-sans text-title text-ink">{s.title}</h3>
                <p className="mt-2 text-caption text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Controls and records: asymmetric 7/5 */}
      <section className="container-wide py-section grid gap-14 lg:grid-cols-12" aria-label="Capabilities">
        <div className="lg:col-span-7">
          <h2 className="text-display-sm text-ink">Controls for the people who sign off</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {[
              ["If Unpaid Hold", "None, Shipment Creation, Document Release or Do not allow. Set per order, inherited from Payment Terms, or defaulted separately for AR and AP."],
              ["Partial invoice application", "Spread the deposit across partial invoices by percentage, or take the remaining balance on the next one."],
              ["Approval limits", "Prepayment invoices above a limit go through a Business Central approval workflow."],
              ["Min. amount and max. percentage", "Stop prepayment invoices that are too small or too large before they're created."],
              ["Standard prepayments off", "Optionally block the built-in Prepayment % fields so everyone uses one method."],
            ].map(([t, d]) => (
              <div key={t} className="grid gap-2 sm:grid-cols-[13rem_1fr] sm:gap-6 py-5">
                <dt className="font-semibold text-ink">{t}</dt>
                <dd className="text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-4 lg:col-start-9 lg:pt-20">
          <h2 className="text-headline text-ink">A record of every step</h2>
          <ul className="mt-5 space-y-4 text-body text-ink-soft">
            <li>
              <strong className="text-ink">One prepayment ledger</strong> for customers and vendors, with currency and
              local-currency amounts on every entry.
            </li>
            <li>
              <strong className="text-ink">Reports</strong>: Prepayment Statement, Vendor Prepayment Aging and a
              Prepayment Trial Balance for month-end reconciliation.
            </li>
            <li>
              <strong className="text-ink">Role centers</strong> for AR and AP prepayment managers, with cues for unpaid
              prepayment invoices.
            </li>
            <li>
              <strong className="text-ink">Audit log and invoice snapshots</strong>, with a retention period you set.
            </li>
            <li>
              <strong className="text-ink">API pages</strong> for Power BI and other reporting tools.
            </li>
          </ul>
        </div>
      </section>

      {/* Who it's for + requirements */}
      <section className="container-wide pb-section grid gap-14 lg:grid-cols-12" aria-labelledby="fit-title">
        <div className="lg:col-span-5">
          <h2 id="fit-title" className="text-display-sm text-ink">
            Built for companies that take deposits
          </h2>
          <p className="mt-4 text-body-lg text-ink-soft max-w-[44ch]">
            Distributors and manufacturers that ask for money before they build or ship, project firms that bill
            up front, and buyers who pay suppliers in advance. If your team tracks deposits in a spreadsheet next to
            Business Central today, this replaces the spreadsheet.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="sr-only">Requirements</h2>
          <SpecSheet
            rows={[
              { label: "Business Central", value: "Online (SaaS), version 26 or later" },
              { label: "Localizations", value: "United States and Canada" },
              { label: "Sides", value: "Accounts receivable and accounts payable, switched on separately" },
              { label: "Sales tax", value: "Prepayment lines are never taxed; works alongside external tax apps with a tax-exempt group" },
              { label: "Permissions", value: "Five permission sets, from full admin to read-only" },
              { label: "Data", value: "Stays in your Business Central tenant" },
            ]}
          />
          <p className="mt-5 text-caption text-muted">
            Full details in the{" "}
            <Link href="/help/prepayments" className="text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700">
              setup and user guide
            </Link>
            .
          </p>
        </div>
      </section>

      <AvailabilityBand product="ERP Prepayments" helpHref="/help/prepayments" />
    </>
  );
}
