import Link from "next/link";

function PrepaymentMini() {
  const rows: [string, string][] = [
    ["Prepayment invoice, 30%", "4,200.00"],
    ["Partial invoice 1", "−1,400.00"],
    ["Partial invoice 2", "−1,400.00"],
  ];
  return (
    <div className="rounded-md bg-brand-950/60 border border-brand-700 p-4 text-caption" aria-hidden="true">
      {rows.map(([label, amount]) => (
        <div key={label} className="flex justify-between gap-4 py-1.5 border-b border-brand-800 last:border-0">
          <span className="text-brand-200">{label}</span>
          <span className="tabular text-canvas">{amount}</span>
        </div>
      ))}
      <div className="flex justify-between gap-4 pt-3">
        <span className="font-semibold text-canvas">Left to apply</span>
        <span className="tabular font-semibold text-mark border-b-[3px] border-double border-mark">1,400.00</span>
      </div>
    </div>
  );
}

function SyncMini() {
  const pairs: [string, string, boolean][] = [
    ["Name", "Account Name", false],
    ["Credit Limit (LCY)", "Credit_Limit__c", false],
    ["Phone No.", "Phone", true],
  ];
  return (
    <div className="rounded-md bg-brand-950/60 border border-brand-700 p-4 text-caption" aria-hidden="true">
      <div className="grid grid-cols-[1fr_auto_1fr] gap-x-3 text-micro text-brand-300 pb-2">
        <span>Business Central</span>
        <span />
        <span>Salesforce</span>
      </div>
      {pairs.map(([bc, sf, conflict]) => (
        <div
          key={bc}
          className={`grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 py-1.5 border-t border-brand-800 ${
            conflict ? "text-copper-400" : "text-canvas"
          }`}
        >
          <span className="truncate">{bc}</span>
          <span className={conflict ? "text-copper-400" : "text-brand-400"}>{conflict ? "≠" : "⇄"}</span>
          <span className="truncate">{sf}</span>
        </div>
      ))}
    </div>
  );
}

const products = [
  {
    name: "ERP Prepayments",
    href: "/products/prepayments",
    lead:
      "Take deposits from customers and pay them to vendors without spreadsheets on the side. Prepayment invoices, partial application across invoices, and holds that stop shipment until the money is in.",
    Mini: PrepaymentMini,
  },
  {
    name: "Salesforce Integration",
    href: "/products/salesforce-integration",
    lead:
      "Two-way sync between Business Central and Salesforce: customers, items, orders with their lines, and files. When both sides change the same field, it holds the record and tells you.",
    Mini: SyncMini,
  },
];

export default function ProductsBand() {
  return (
    <section className="bg-brand-900 text-canvas py-section" aria-labelledby="products-title">
      <div className="container-wide">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end mb-12 md:mb-16">
          <h2 id="products-title" className="text-display text-canvas lg:col-span-7 max-w-[16ch]">
            We also build the apps we kept needing.
          </h2>
          <p className="text-body-lg text-brand-200 lg:col-span-5 max-w-[46ch]">
            Two Business Central extensions for problems the standard product leaves to spreadsheets. Both are
            being prepared for Microsoft AppSource, for companies in the US and Canada.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {products.map(({ name, href, lead, Mini }, i) => (
            <Link
              key={href}
              href={href}
              className={`group card-hover-dark flex flex-col p-6 md:p-8 ${i === 0 ? "lg:col-span-7" : "lg:col-span-5"}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h3 className="text-headline text-canvas">{name}</h3>
                <span className="text-micro text-brand-200 border border-brand-600 rounded-sm px-2 py-1">
                  Coming to AppSource
                </span>
              </div>
              <p className="text-body text-brand-100 max-w-[54ch] mb-7">{lead}</p>
              <div className="mt-auto">
                <Mini />
                <span className="mt-6 inline-flex items-center gap-1.5 text-caption font-semibold text-mark underline decoration-mark/40 decoration-2 underline-offset-4 group-hover:decoration-mark">
                  {name}: features and requirements
                  <span aria-hidden="true" className="transition-transform duration-fast ease-out group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
