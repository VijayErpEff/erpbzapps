"use client";

import Link from "next/link";
import CTABanner from "@/components/ui/CTABanner";
import FadeIn from "@/components/ui/FadeIn";

/** Article illustration SVGs for each topic */
function ERPvsQBVisual() {
  return (
    <svg viewBox="0 0 280 120" fill="none" className="w-full h-full">
      {/* QB side */}
      <g>
        <rect x="30" y="25" width="80" height="70" rx="6" fill="var(--c-copper-500)" opacity="0.06" />
        <rect x="30" y="25" width="80" height="70" rx="6" stroke="var(--c-copper-500)" strokeWidth="0.8" opacity="0.1" />
        <text x="70" y="45" fontSize="6" fontWeight="600" fill="var(--c-copper-500)" textAnchor="middle" opacity="0.3">QuickBooks</text>
        {[0, 1, 2].map(i => (
          <rect key={i} x="42" y={54 + i * 10} width={44 - i * 10} height="4" rx="2" fill="var(--c-copper-500)" opacity={0.08 - i * 0.02} />
        ))}
      </g>
      {/* Arrow */}
      <path d="M120 60 L155 60" stroke="url(#blog1)" strokeWidth="2" strokeLinecap="round" opacity="0.2" />
      <path d="M150 55 L157 60 L150 65" stroke="url(#blog1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.2" />
      {/* BC side */}
      <g>
        <rect x="165" y="20" width="90" height="80" rx="6" fill="var(--c-brand-500)" opacity="0.04" />
        <rect x="165" y="20" width="90" height="80" rx="6" stroke="var(--c-brand-500)" strokeWidth="0.8" opacity="0.08" />
        <rect x="173" y="28" width="5" height="5" fill="var(--c-copper-500)" rx="0.5" />
        <rect x="179" y="28" width="5" height="5" fill="var(--c-brand-400)" rx="0.5" />
        <rect x="173" y="34" width="5" height="5" fill="var(--c-brand-600)" rx="0.5" />
        <rect x="179" y="34" width="5" height="5" fill="var(--c-mark)" rx="0.5" />
        <text x="195" y="34" fontSize="4.5" fontWeight="600" fill="var(--c-ink)" opacity="0.3">Business Central</text>
        {/* Dashboard elements */}
        <rect x="173" y="48" width="35" height="20" rx="3" fill="var(--c-brand-500)" opacity="0.06" />
        <rect x="212" y="48" width="35" height="20" rx="3" fill="var(--c-brand-300)" opacity="0.06" />
        <path d="M177 62 L185 56 L193 58 L201 52" stroke="var(--c-brand-500)" strokeWidth="1" fill="none" opacity="0.15" strokeLinecap="round" />
        {[0, 1].map(i => (
          <rect key={i} x="173" y={76 + i * 10} width={60 - i * 15} height="4" rx="2" fill="var(--c-brand-500)" opacity={0.08 - i * 0.02} />
        ))}
      </g>
      <defs>
        <linearGradient id="blog1" x1="120" y1="60" x2="155" y2="60"><stop offset="0%" stopColor="var(--c-copper-500)" /><stop offset="100%" stopColor="var(--c-brand-500)" /></linearGradient>
      </defs>
    </svg>
  );
}

function SpreadsheetVisual() {
  return (
    <svg viewBox="0 0 280 120" fill="none" className="w-full h-full">
      {/* Spreadsheet grid */}
      <g>
        <rect x="35" y="20" width="100" height="80" rx="5" fill="var(--c-surface)" />
        <rect x="35" y="20" width="100" height="80" rx="5" stroke="var(--c-line)" strokeWidth="0.5" />
        <rect x="35" y="20" width="100" height="14" rx="5" fill="var(--c-wash)" />
        <rect x="35" y="28" width="100" height="6" fill="var(--c-wash)" />
        {[0, 1, 2, 3].map(r => [0, 1, 2].map(c => (
          <rect key={`${r}-${c}`} x={40 + c * 30} y={38 + r * 14} width="24" height="8" rx="1.5" fill="var(--c-ink)" opacity={0.04 + (r === 2 && c === 1 ? 0.05 : 0)} />
        )))}
        {/* Warning on a cell */}
        <g>
          <circle cx="82" cy="68" r="4" fill="var(--c-danger)" opacity="0.15" />
          <text x="82" y="70" fontSize="5" fontWeight="700" fill="var(--c-danger)" textAnchor="middle" opacity="0.4">!</text>
        </g>
      </g>
      {/* Warning signs */}
      {[
        { x: 155, y: 30, label: "Manual errors" },
        { x: 155, y: 52, label: "No automation" },
        { x: 155, y: 74, label: "Data silos" },
        { x: 155, y: 96, label: "No visibility" },
      ].map((sign) => (
        <g key={sign.label}>
          <rect x={sign.x} y={sign.y - 8} width="90" height="16" rx="4" fill="var(--c-danger)" opacity="0.04" />
          <circle cx={sign.x + 10} cy={sign.y} r="3" fill="var(--c-danger)" opacity="0.15" />
          <text x={sign.x + 10} y={sign.y + 1.5} fontSize="4" fontWeight="700" fill="var(--c-danger)" textAnchor="middle" opacity="0.4">!</text>
          <text x={sign.x + 20} y={sign.y + 2} fontSize="4.5" fill="var(--c-danger)" opacity="0.3">{sign.label}</text>
        </g>
      ))}
    </svg>
  );
}

function ROIVisual() {
  return (
    <svg viewBox="0 0 280 120" fill="none" className="w-full h-full">
      {/* ROI chart */}
      <g>
        {/* Axes */}
        <line x1="50" y1="100" x2="250" y2="100" stroke="var(--c-ink)" strokeWidth="0.5" opacity="0.1" />
        <line x1="50" y1="20" x2="50" y2="100" stroke="var(--c-ink)" strokeWidth="0.5" opacity="0.1" />
        {/* Y labels */}
        <text x="44" y="98" fontSize="4" fill="var(--c-muted)" textAnchor="end">$0</text>
        <text x="44" y="58" fontSize="4" fill="var(--c-muted)" textAnchor="end">$50K</text>
        <text x="44" y="25" fontSize="4" fill="var(--c-muted)" textAnchor="end">$100K</text>
        {/* Investment line (flat) */}
        <path d="M60 75 L240 65" stroke="var(--c-danger)" strokeWidth="1.5" strokeDasharray="4 3" fill="none" opacity="0.15" />
        <text x="244" y="62" fontSize="4" fill="var(--c-danger)" opacity="0.2">Cost</text>
        {/* ROI line (growing) */}
        <path d="M60 90 Q100 82 130 65 Q160 48 200 35 Q230 25 240 22" stroke="url(#blog6)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <text x="244" y="20" fontSize="4" fill="var(--c-brand-300)" opacity="0.3">ROI</text>
        {/* Fill under ROI curve */}
        <path d="M60 90 Q100 82 130 65 Q160 48 200 35 Q230 25 240 22 V100 H60 Z" fill="url(#blog6)" opacity="0.03" />
        {/* Breakeven point */}
        <g>
          <line x1="115" y1="70" x2="115" y2="100" stroke="var(--c-brand-300)" strokeWidth="1" strokeDasharray="2 2" opacity="0.15" />
          <text x="115" y="108" fontSize="3.5" fill="var(--c-brand-300)" textAnchor="middle" opacity="0.25">Break-even</text>
        </g>
      </g>
      <defs>
        <linearGradient id="blog6" x1="60" y1="90" x2="240" y2="22"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" /></linearGradient>
      </defs>
    </svg>
  );
}

const articles = [
  {
    title: "Business Central vs. QuickBooks: When It's Time to Upgrade",
    summary: "QuickBooks is good software. Here are the specific points where growing companies outgrow it, and what Business Central does differently.",
    category: "ERP",
    visual: ERPvsQBVisual,
    href: "/blog/business-central-vs-quickbooks",
    date: "2026-03-10",
    readTime: "10 min",
  },
  {
    title: "5 Signs Your Business Has Outgrown Spreadsheets",
    summary: "Version conflicts, month-end that takes two weeks, inventory nobody trusts. How to tell it's time for a real system.",
    category: "Operations",
    visual: SpreadsheetVisual,
    href: "/blog/signs-outgrown-spreadsheets",
    date: "2026-03-05",
    readTime: "8 min",
  },
  {
    title: "The ROI of Business Central for Small Businesses",
    summary: "Where the savings come from, where they don't, and how to estimate them for your own company before you commit.",
    category: "ERP",
    visual: ROIVisual,
    href: "/blog/roi-business-central",
    date: "2026-02-28",
    readTime: "9 min",
  },
];

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function BlogContent() {
  const [lead, ...rest] = articles;
  const LeadVisual = lead.visual;
  return (
    <>
      <section className="pt-8 pb-section-sm">
        <div className="container-wide grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="lg:col-span-7 text-display text-ink max-w-[16ch]">Notes from the ledger</h1>
          <p className="lg:col-span-4 lg:col-start-9 text-body-lg text-muted">
            Practical writing on Business Central, Salesforce and the work of running a growing company&apos;s back office.
          </p>
        </div>
      </section>

      <section className="pb-section">
        <div className="container-wide">
          {/* Lead article */}
          <FadeIn>
            <Link href={lead.href} className="card-hover group grid md:grid-cols-12 bg-surface">
              <div className="md:col-span-7 h-[220px] md:h-[300px] bg-wash border-b md:border-b-0 md:border-r border-line" aria-hidden="true">
                <LeadVisual />
              </div>
              <div className="md:col-span-5 p-6 md:p-10 flex flex-col justify-center">
                <p className="text-caption text-muted">
                  <span className="font-semibold text-brand-700">{lead.category}</span> ·{" "}
                  <time dateTime={lead.date}>{fmt(lead.date)}</time> · {lead.readTime}
                </p>
                <h2 className="text-headline text-ink mt-3 group-hover:text-brand-700 transition-colors duration-fast">
                  {lead.title}
                </h2>
                <p className="text-body text-muted mt-3">{lead.summary}</p>
              </div>
            </Link>
          </FadeIn>

          {/* The rest, as a ruled list */}
          <ul className="mt-12 border-t border-ink">
            {rest.map((a) => (
              <li key={a.href} className="border-b border-line">
                <Link href={a.href} className="group grid gap-3 py-7 md:grid-cols-12 md:items-baseline hover:bg-surface transition-colors duration-fast">
                  <p className="md:col-span-3 text-caption text-muted">
                    <span className="font-semibold text-brand-700">{a.category}</span> ·{" "}
                    <time dateTime={a.date}>{fmt(a.date)}</time>
                  </p>
                  <div className="md:col-span-8">
                    <h2 className="text-title text-ink group-hover:text-brand-700">{a.title}</h2>
                    <p className="text-body text-muted mt-2 max-w-[64ch]">{a.summary}</p>
                  </div>
                  <span aria-hidden="true" className="hidden md:block md:col-span-1 justify-self-end text-muted transition-transform duration-fast ease-out group-hover:translate-x-1 group-hover:text-brand-700">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-body text-muted">
            Follow new posts with the{" "}
            <a href="/feed.xml" className="text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700">
              RSS feed
            </a>
            .
          </p>
        </div>
      </section>

      <CTABanner
        title="Have a question about Business Central or Salesforce?"
        subtitle="Ask it. If the answer is short, we'll just email it back."
        buttonText="Ask a question"
        buttonHref="/contact"
      />
    </>
  );
}
