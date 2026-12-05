import Link from "next/link";

const destinations = [
  { label: "Services", href: "/services", note: "Business Central, Salesforce, integration, support" },
  { label: "Products", href: "/products", note: "ERP Prepayments and Salesforce Integration apps" },
  { label: "Help center", href: "/help", note: "Setup and user guides for our apps" },
  { label: "Contact", href: "/contact", note: "Ask us directly" },
];

export default function NotFound() {
  return (
    <section className="pt-28 pb-section">
      <div className="container-wide grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-display text-display-xl text-brand-600 tabular" aria-hidden="true">
            404
          </p>
          <h1 className="text-display-sm text-ink mt-2">No entry for this page.</h1>
          <p className="text-body-lg text-muted mt-4 max-w-[40ch]">
            The address may be mistyped, or the page has moved. One of these is probably what you were after.
          </p>
        </div>
        <ul className="lg:col-span-6 lg:col-start-7 border-t-2 border-ink self-end">
          {destinations.map((d) => (
            <li key={d.href} className="border-b border-line">
              <Link href={d.href} className="group flex items-center justify-between gap-6 py-4 min-h-[44px]">
                <span>
                  <span className="block text-title text-ink group-hover:text-brand-700">{d.label}</span>
                  <span className="block text-caption text-muted mt-0.5">{d.note}</span>
                </span>
                <span aria-hidden="true" className="text-muted transition-transform duration-fast ease-out group-hover:translate-x-1 group-hover:text-brand-700">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
