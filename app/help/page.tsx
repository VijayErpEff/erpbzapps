import type { Metadata } from "next";
import Link from "next/link";
import { DocHeader } from "./_doc/Doc";
import { BUSINESS_HOURS, SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Help center",
  description:
    "Setup and user guides for the ERP Prepayments and Salesforce Integration apps for Business Central, and how to reach support.",
  alternates: { canonical: "https://erpbizapps.com/help" },
};

const guides = [
  {
    name: "ERP Prepayments",
    href: "/help/prepayments",
    summary: "Configure prepayment accounts and holds, then run customer and vendor prepayments from invoice to final deduction.",
    topics: ["Configuration", "Permission sets", "AR and AP flows", "Partial invoice application", "If Unpaid Hold", "Troubleshooting"],
  },
  {
    name: "Salesforce Integration",
    href: "/help/salesforce-integration",
    summary: "Connect your Salesforce org, map records and documents, and handle conflicts, failures and staging.",
    topics: ["External Client App", "Entity and field mappings", "Record matching", "Conflict rules", "Sync Staging", "Rollback"],
  },
];

const checklist = [
  "Business Central version, and whether it's production or sandbox",
  "App name and version (Extension Management shows it)",
  "The document, order or mapping involved",
  "What you did, step by step, and what you expected",
  "The exact error text, or a screenshot",
];

export default function HelpPage() {
  return (
    <>
      <DocHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Help" }]}
        title="Help center"
        intro={<p>Guides for our Business Central apps, written by the people who build them.</p>}
      />

      <section className="container-main py-12 md:py-16" aria-labelledby="guides-title">
        <h2 id="guides-title" className="sr-only">
          Guides
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {guides.map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="group grid gap-4 md:grid-cols-12 py-8 md:py-10 px-2 -mx-2 rounded-sm hover:bg-wash active:bg-line/50 transition-colors duration-fast"
              >
                <div className="md:col-span-5">
                  <h3 className="text-headline text-ink group-hover:text-brand-700 transition-colors duration-fast">
                    {g.name}
                    <span aria-hidden="true" className="inline-block ml-2 transition-transform duration-fast ease-out group-hover:translate-x-1">
                      →
                    </span>
                  </h3>
                  <p className="mt-2 text-body text-ink-soft max-w-[46ch]">{g.summary}</p>
                </div>
                <ul className="md:col-span-6 md:col-start-7 flex flex-wrap gap-2 content-start" aria-label={`${g.name} topics`}>
                  {g.topics.map((t) => (
                    <li key={t} className="text-caption text-ink-soft border border-line rounded-sm px-2.5 py-1 bg-surface">
                      {t}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-wash border-y border-line" aria-labelledby="support-title">
        <div className="container-main py-14 md:py-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="support-title" className="text-display-sm text-ink">
              Get support
            </h2>
            <p className="mt-4 text-body-lg text-ink-soft">
              Email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700"
              >
                {SUPPORT_EMAIL}
              </a>
              . A person replies within one business day.
            </p>
            <p className="mt-3 text-caption text-muted">{BUSINESS_HOURS}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="font-sans text-title text-ink mb-4">Include this and we can usually answer in one reply</h3>
            <ul className="text-body text-ink-soft">
              {checklist.map((c) => (
                <li key={c} className="flex gap-3 py-2.5 border-b border-line">
                  <svg width="18" height="18" viewBox="0 0 18 18" className="mt-1 shrink-0" aria-hidden="true">
                    <rect x="1" y="1" width="16" height="16" rx="2" fill="none" stroke="var(--c-line-strong)" />
                    <path d="M5 9.5l2.5 2.5L13 6.5" fill="none" stroke="var(--c-brand-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-caption text-muted">
              For a new project or a question that isn&apos;t about the apps, use the{" "}
              <Link href="/contact" className="text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700">
                contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
