import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import { AvailabilityBand, ProductJsonLd, SpecSheet } from "../_parts";

const DESCRIPTION =
  "Two-way sync between Microsoft Dynamics 365 Business Central and Salesforce: customers, contacts, items, documents with lines and files, with configurable mappings, conflict rules, staging and rollback.";

export const metadata: Metadata = {
  title: "Salesforce Integration for Business Central",
  description: DESCRIPTION,
  alternates: { canonical: "https://erpbizapps.com/products/salesforce-integration" },
};

type Row = { bc: string; bcVal: string; how: string; sf: string; sfVal: string; conflict?: boolean };

const rows: Row[] = [
  { bc: "No.", bcVal: "C00050", how: "Key", sf: "AccountNumber", sfVal: "C00050" },
  { bc: "Name", bcVal: "Gulf Coast Supply", how: "Direct", sf: "Name", sfVal: "Gulf Coast Supply" },
  { bc: "Credit Limit (LCY)", bcVal: "25,000.00", how: "Direct", sf: "Credit_Limit__c", sfVal: "25,000.00" },
  { bc: "Phone No.", bcVal: "(727) 555-0140", how: "Conflict", sf: "Phone", sfVal: "(727) 555-0199", conflict: true },
  { bc: "Customer Posting Group", bcVal: "DOMESTIC", how: "Option map", sf: "Type", sfVal: "Customer - Direct" },
];

function RecordPair() {
  return (
    <figure>
      <div className="bg-surface border border-line rounded-lg shadow-sheet overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-5 py-3 border-b border-line bg-wash text-caption">
          <p className="font-semibold text-ink">
            <span className="inline-block h-2 w-2 rounded-full bg-brand-600 mr-2 align-middle" aria-hidden="true" />
            Business Central · Customer
          </p>
          <span className="text-muted text-micro">mapping CUST-ACCT</span>
          <p className="font-semibold text-ink text-right">
            Salesforce · Account
            <span className="inline-block h-2 w-2 rounded-full bg-copper-500 ml-2 align-middle" aria-hidden="true" />
          </p>
        </div>
        <ul className="text-caption tabular">
          {rows.map((r, i) => (
            <li
              key={r.bc}
              className={`grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-5 py-3 border-b border-line last:border-b-0 post-in ${
                r.conflict ? "bg-copper-100/60" : ""
              }`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="min-w-0">
                <p className="text-micro text-muted truncate">{r.bc}</p>
                <p className="font-semibold text-ink truncate">{r.conflict ? <span className="mark">{r.bcVal}</span> : r.bcVal}</p>
              </div>
              <span
                className={`text-micro font-semibold rounded-sm px-2 py-1 whitespace-nowrap ${
                  r.conflict ? "bg-copper-600 text-canvas" : "bg-brand-50 text-brand-800 border border-brand-200"
                }`}
              >
                {r.conflict ? "⚠ Conflict" : `⇄ ${r.how}`}
              </span>
              <div className="min-w-0 text-right">
                <p className="text-micro text-muted truncate">{r.sf}</p>
                <p className="font-semibold text-ink truncate">{r.sfVal}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="px-4 sm:px-5 py-3 border-t border-line bg-wash text-caption text-ink-soft flex flex-wrap items-center justify-between gap-2">
          <span>
            Rule: <strong className="text-ink">Manual</strong>. Nothing written until someone decides.
          </span>
          <span className="text-micro font-semibold text-copper-600">Has Conflict = Yes</span>
        </div>
      </div>
      <figcaption className="mt-3 text-micro text-muted">
        Example: both sides changed the phone number since the last sync. Every other field still syncs.
      </figcaption>
    </figure>
  );
}

const jobs = [
  {
    title: "Keep master data in step",
    body: "Customers, contacts, items, vendors or any other table, to any Salesforce object. Each mapping has its own direction: both ways, Business Central to Salesforce, or the reverse.",
  },
  {
    title: "Move whole documents",
    body: "Header and lines together, such as posted invoices with payment status or won opportunities as sales orders. Choose all-or-nothing per line table, or let valid lines through.",
  },
  {
    title: "Carry the files",
    body: "Files in a record's Attachments FactBox go to its Salesforce Files list, and Salesforce files come back, following the mapping's direction. Each file is tracked once, so nothing ping-pongs.",
  },
];

export default function SalesforceProductPage() {
  return (
    <>
      <ProductJsonLd name="Salesforce Integration" description={DESCRIPTION} url="https://erpbizapps.com/products/salesforce-integration" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Salesforce Integration" }]} />

      <section className="relative">
        <div className="container-wide pt-8 pb-16 lg:pb-0 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:pt-6">
            <p className="text-caption font-semibold text-brand-700">Business Central app · Salesforce sync</p>
            <h1 className="mt-3 text-display-xl text-ink">
              Salesforce Integration for Business Central
            </h1>
            <p className="mt-6 text-body-lg text-ink-soft max-w-[46ch]">
              Salesforce Integration syncs Business Central and Salesforce in both directions: records, documents with
              their lines, and files. When both sides change the same record, it follows the rule you set instead of
              guessing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" size="lg">
                Request a demo
              </Button>
              <Button href="/help/salesforce-integration" variant="secondary" size="lg">
                Setup guide
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7 lg:translate-y-16 relative z-10">
            <RecordPair />
          </div>
        </div>
      </section>

      {/* What it syncs: one large lead item, two supporting */}
      <section className="bg-wash border-y border-line lg:pt-24" aria-labelledby="jobs-title">
        <div className="container-wide py-section-sm">
          <h2 id="jobs-title" className="text-display-sm text-ink max-w-[22ch]">
            What it syncs
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-12 border-t-2 border-ink pt-8">
            <div className="lg:col-span-6">
              <h3 className="font-sans text-headline text-ink">{jobs[0].title}</h3>
              <p className="mt-3 text-body-lg text-ink-soft max-w-[50ch]">{jobs[0].body}</p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 space-y-8">
              {jobs.slice(1).map((j) => (
                <div key={j.title}>
                  <h3 className="font-sans text-title text-ink">{j.title}</h3>
                  <p className="mt-2 text-body text-ink-soft">{j.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* When things go wrong: the part integrations usually skip */}
      <section className="container-wide py-section" aria-labelledby="failure-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="failure-title" className="text-display-sm text-ink">
              Built for the day something fails
            </h2>
            <p className="mt-4 text-body-lg text-ink-soft">
              Validation rules, locked records, API limits, a field someone renamed. The app expects them.
            </p>
          </div>
          <dl className="lg:col-span-7 lg:col-start-6 divide-y divide-line border-y border-line">
            {[
              ["Conflict rules", "SF Wins, BC Wins, Latest Wins or Manual, per mapping. Conflicts are detected on mapped fields only, so unrelated edits don't trigger them."],
              ["Retries", "Failed records retry with growing waits. Rate limits and expired tokens are handled without stopping the run."],
              ["Sync Staging", "Every record that couldn't be written, with its data and the error. Fix it, edit the staged values, reprocess or discard. Resolved records stay as history."],
              ["Rollback", "Revert the Business Central side of a whole sync run, or a single record."],
              ["Dry run", "See what a sync would create, update or skip before it writes anything."],
              ["Audit log", "Per-record history of every run: what changed, from which side, and who started it."],
            ].map(([t, d]) => (
              <div key={t} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6 py-5">
                <dt className="font-semibold text-ink">{t}</dt>
                <dd className="text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Setup + requirements */}
      <section className="container-wide pb-section grid gap-14 lg:grid-cols-12" aria-labelledby="setup-title">
        <div className="lg:col-span-5">
          <h2 id="setup-title" className="text-display-sm text-ink">
            Configured, not coded
          </h2>
          <p className="mt-4 text-body-lg text-ink-soft max-w-[44ch]">
            Mappings, field transformations (direct, formulas, lookups, conditions, picklist maps and more) and record
            matching are set up on Business Central pages. Templates cover accounts, contacts, products, customer
            finance, invoices and won opportunities. Developers get integration events and custom transformers for the
            rest.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="sr-only">Requirements</h2>
          <SpecSheet
            rows={[
              { label: "Business Central", value: "Online (SaaS), version 27 or later" },
              { label: "Localizations", value: "United States and Canada" },
              { label: "Salesforce edition", value: "Enterprise, Unlimited or Performance. Professional Edition needs Salesforce's Web Services API add-on first." },
              { label: "Salesforce", value: "An External Client App with OAuth 2.0 (Client Credentials for unattended sync)" },
              { label: "Volume", value: "Bulk API 2.0 for initial loads; batched requests for day-to-day sync" },
              { label: "Permissions", value: "Admin and user permission sets in Business Central" },
              { label: "Data", value: "Moves directly between your Business Central and Salesforce tenants" },
            ]}
          />
          <p className="mt-5 text-caption text-muted">
            Full details in the{" "}
            <Link
              href="/help/salesforce-integration"
              className="text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700"
            >
              setup and user guide
            </Link>
            .
          </p>
        </div>
      </section>

      <AvailabilityBand product="Salesforce Integration" helpHref="/help/salesforce-integration" />
    </>
  );
}
