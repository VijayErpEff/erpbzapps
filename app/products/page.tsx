import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Business Central apps",
  description:
    "Business Central apps from ERP Business Apps, LLC: ERP Prepayments for customer and vendor deposits, and Salesforce Integration for two-way sync. Coming to Microsoft AppSource.",
  alternates: { canonical: "https://erpbizapps.com/products" },
};

const apps = [
  {
    name: "ERP Prepayments",
    href: "/products/prepayments",
    help: "/help/prepayments",
    line: "Customer and vendor deposits, from prepayment invoice to the deduction on the final invoice.",
    facts: ["AR and AP", "Holds on unpaid orders", "Partial invoice application", "Prepayment ledger and reports"],
    requires: "Business Central online, version 26+",
  },
  {
    name: "Salesforce Integration",
    href: "/products/salesforce-integration",
    help: "/help/salesforce-integration",
    line: "Two-way sync between Business Central and Salesforce: records, documents with lines, and files.",
    facts: ["Any table to any object", "Conflict rules", "Sync Staging and retries", "Rollback and audit log"],
    requires: "Business Central online, version 27+",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products" }]} />
      <header className="container-wide pt-8 pb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h1 className="lg:col-span-7 text-display-xl text-ink max-w-[16ch]">Apps we built for Business Central.</h1>
        <p className="lg:col-span-4 lg:col-start-9 text-body-lg text-ink-soft">
          Two Business Central extensions from the team that implements Business Central and Salesforce. Both are on
          their way to Microsoft AppSource for the United States and Canada.
        </p>
      </header>

      <div className="container-wide pb-section">
        <ul className="border-t-2 border-ink">
          {apps.map((a, i) => (
            <li key={a.href} className="border-b border-line">
              <article className="grid gap-8 py-12 lg:grid-cols-12 lg:items-start">
                <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <h2 className="text-display text-ink">
                    <Link href={a.href} className="hover:text-brand-700 transition-colors duration-fast">
                      {a.name}
                    </Link>
                  </h2>
                  <p className="mt-4 text-body-lg text-ink-soft max-w-[44ch]">{a.line}</p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Button href={a.href}>See {a.name}</Button>
                    <Button href={a.help} variant="ghost">
                      Setup guide
                    </Button>
                  </div>
                </div>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : "lg:col-start-8"}`}>
                  <ul className="bg-surface border border-line rounded-lg divide-y divide-line">
                    {a.facts.map((f) => (
                      <li key={f} className="flex items-center gap-3 px-5 py-3.5 text-body text-ink">
                        <span className="h-1.5 w-3 bg-brand-500 rounded-sm" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                    <li className="px-5 py-3.5 text-caption text-muted bg-wash rounded-b-lg">
                      Requires {a.requires}. Status: coming to Microsoft AppSource.
                    </li>
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
