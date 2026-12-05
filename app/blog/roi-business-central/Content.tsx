"use client";

import Link from "next/link";
import CTABanner from "@/components/ui/CTABanner";

export default function Content() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-6 pb-10 md:pt-8 md:pb-14 overflow-hidden">
        <div className="container-narrow relative z-10">
          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 min-h-[44px] text-caption text-brand-700 font-semibold hover:text-brand-900 mb-4"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="rotate-180">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Blog
            </Link>
          </div>

          <div
            className="flex items-center gap-3 mb-4"
          >
            <span className="text-caption font-semibold text-brand-700">ERP</span>
            <span className="text-caption text-muted">Feb 28, 2026</span>
            <span className="text-caption text-muted">9 min read</span>
          </div>

          <h1
            className="text-display text-ink"
          >
            The ROI of Business Central for{" "}
            Small Businesses
          </h1>

          <p
            className="text-body-lg text-muted mt-5 max-w-[60ch]"
          >
            ERP is an investment, not an expense. But to make the case internally, you need real numbers. Here&apos;s how to think about the return on a Business Central implementation.
          </p>
        </div>
      </section>

      {/* Article Body */}
      <section className="pb-section">
        <div className="container-narrow">
          <article className="max-w-prose">
            <p className="text-body-lg text-ink-soft mb-6">
              When a small business owner hears &ldquo;ERP implementation,&rdquo; the first question
              is almost always about cost. That&apos;s fair — it&apos;s a significant investment. But
              the more important question is: what does it cost you to not have one?
            </p>

            <p className="text-body text-ink-soft mb-6">
              The ROI of{" "}
              <Link href="/services/business-central" className="text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700 font-medium">Business Central</Link>
              {" "}isn&apos;t theoretical. It shows up in concrete, measurable
              improvements across your operations — faster financial closes, fewer errors, lower
              inventory carrying costs, and teams that spend their time on strategy instead of
              data entry. Let&apos;s break it down.
            </p>

            <h2 className="text-headline text-ink mt-10 mb-4">
              Time Savings: Your Most Expensive Resource
            </h2>

            <p className="text-body text-ink-soft mb-4">
              Time is where the ROI hits first, and it&apos;s often the biggest single category of
              return. Consider the financial close process. In a typical small business running on
              QuickBooks or spreadsheets, the monthly close takes 8-10 business days. Reconciling
              bank accounts, matching AP to POs, reviewing inventory valuations, correcting entries,
              building reports — all of it manual, all of it time-consuming.
            </p>

            <p className="text-body text-ink-soft mb-4">
              With Business Central, companies routinely reduce their close to 3-4 days. Automated
              bank reconciliation, built-in matching rules for AP/AR, real-time inventory costing,
              and standardized reporting templates eliminate the manual grunt work. That&apos;s 5-7
              business days saved every month — just in finance.
            </p>

            <p className="text-body text-ink-soft mb-6">
              Order processing shows similar gains. Businesses that previously took 15-20 minutes
              per order (checking inventory, creating the sales order, generating a pick list,
              invoicing after shipment) cut that to 4-5 minutes with Business Central&apos;s
              integrated order-to-cash workflow. For a company processing 50 orders per day,
              that&apos;s roughly 8 hours of labor saved daily — the equivalent of a full-time
              employee.
            </p>

            <h2 className="text-headline text-ink mt-10 mb-4">
              Error Reduction: Eliminating Costly Mistakes
            </h2>

            <p className="text-body text-ink-soft mb-4">
              Manual data entry is error-prone by nature. When the same information — a customer
              address, a product price, an order quantity — has to be keyed into multiple systems,
              errors compound. Error rates of 1 to 4 percent are commonly cited for manual keying.
              That might sound small, but applied across thousands of
              transactions per month, the impact is real.
            </p>

            <p className="text-body text-ink-soft mb-4">
              Business Central removes most of that rekeying, which is where most entry errors come
              from. When a sales order is created, it pulls pricing from the customer&apos;s price list
              automatically. When it ships, the invoice generates from the shipment data — no
              rekeying. When a vendor invoice arrives, it matches against the purchase order and
              receiving document automatically.
            </p>

            <p className="text-body text-ink-soft mb-6">
              The dollar impact varies by business. As an illustration: if you process 2,000 invoices per
              month and your error rate drops from 3% to 0.3%, that&apos;s 54 fewer errors per month.
              If each error costs $50-200 to investigate and correct (staff time, customer
              credits, reshipments), you&apos;re looking at $2,700-10,800 in monthly savings from
              error reduction alone.
            </p>

            <h2 className="text-headline text-ink mt-10 mb-4">
              Inventory Optimization: Less Capital Tied Up
            </h2>

            <p className="text-body text-ink-soft mb-4">
              For product-based businesses, inventory is one of the largest assets on the balance
              sheet — and one of the hardest to optimize without proper tools. Too much inventory
              ties up cash and increases carrying costs (storage, insurance, depreciation, and
              obsolescence). Too little means stockouts, lost sales, and unhappy customers.
            </p>

            <p className="text-body text-ink-soft mb-4">
              Companies running inventory in spreadsheets or basic accounting software often find,
              at their first proper count, that a meaningful share of records don&apos;t match what&apos;s
              on the shelf. Business Central&apos;s warehouse features (bins, barcode scanning and
              cycle counting) close much of that gap, because stock moves are recorded when they
              happen instead of reconstructed later.
            </p>

            <p className="text-body text-ink-soft mb-6">
              The financial impact can be substantial. Carrying costs are often estimated at 20 to
              30 percent of inventory value per year. For a company carrying $1M in average
              inventory, trimming those costs by a fifth through better planning and replenishment
              would save $40,000 to $60,000 a year. Add in the revenue protected by avoiding
              stockouts, and inventory optimization alone can pay for a significant portion of
              the implementation.
            </p>

            <h2 className="text-headline text-ink mt-10 mb-4">
              Reporting and Decisions: From Hindsight to Insight
            </h2>

            <p className="text-body text-ink-soft mb-4">
              In a spreadsheet-driven business, reporting is backward-looking by definition. Your
              financial reports reflect what happened last month — after someone spent days
              compiling the data. Strategic decisions are made on stale information because fresh
              information simply isn&apos;t available.
            </p>

            <p className="text-body text-ink-soft mb-6">
              Business Central changes this fundamentally. With built-in financial reporting and
              native Power BI integration, your leadership team gets real-time dashboards showing
              cash position, revenue by product line, gross margin by customer, open AP aging, and
              inventory turnover — updated continuously, not monthly. The shift from
              &ldquo;reporting on what happened&rdquo; to &ldquo;seeing what&apos;s happening
              right now&rdquo; is the difference between reactive and proactive management. That
              has an ROI, even if it&apos;s harder to put an exact dollar figure on.
            </p>

            <h2 className="text-headline text-ink mt-10 mb-4">
              Typical Investment and Payback Period
            </h2>

            <p className="text-body text-ink-soft mb-4">
              Let&apos;s talk real numbers. For a small business (under $10M revenue, 10-30 users),
              a Business Central implementation commonly runs $30,000 to $80,000 for the initial
              project, including configuration, data migration, customizations and training.
              Licenses are separate: Microsoft&apos;s list price is $80 per user per month for
              Essentials and $110 for Premium (which adds manufacturing and service management),
              as of the October 2025 price change. Check Microsoft&apos;s site for current pricing.
            </p>

            <p className="text-body text-ink-soft mb-4">
              For a mid-size business ($10M-50M revenue, 30-100 users), implementations typically
              range from $80,000-200,000, reflecting greater complexity — more modules, more
              integrations, more data migration, and more customization requirements.
            </p>

            <p className="text-body text-ink-soft mb-4">
              Payback depends almost entirely on how much manual work and error you start with.
              Rather than trust a generic ROI figure (including any from a vendor), add up the hard
              savings above for your own company: hours of rekeying, cost of errors, inventory
              carrying cost. Then compare them with the project and license costs. If the savings
              don&apos;t cover the costs within two or three years, the timing may not be right yet.
            </p>

            <p className="text-body text-ink-soft mb-6">
              These are not aspirational numbers. They&apos;re based on real implementation outcomes
              across hundreds of SMB deployments. Your specific ROI will depend on your starting
              point (the more manual your current processes, the higher the return), your industry,
              and how thoroughly you adopt the system.
            </p>

            <h2 className="text-headline text-ink mt-10 mb-4">
              The Hidden Costs of Not Upgrading
            </h2>

            <p className="text-body text-ink-soft mb-4">
              The ROI calculation isn&apos;t complete without considering what happens if you don&apos;t
              invest. The costs of staying on inadequate systems are real, even if they don&apos;t
              show up as a line item on your P&L.
            </p>

            <p className="text-body text-ink-soft mb-3">
              <strong className="text-ink">Opportunity cost.</strong> Every hour your controller spends
              on manual reconciliation is an hour they&apos;re not analyzing margins or identifying
              cost reduction opportunities. Every week your ops team spends managing inventory
              in spreadsheets is a week they&apos;re not optimizing your supply chain.
            </p>

            <p className="text-body text-ink-soft mb-3">
              <strong className="text-ink">Employee turnover.</strong> Talented professionals don&apos;t
              stay long at companies where much of the job is manual data entry. They leave for
              organizations with better tools. Gallup estimates that replacing an employee costs
              between one-half and two times their annual salary, once recruiting, onboarding and
              lost productivity are counted.
            </p>

            <p className="text-body text-ink-soft mb-6">
              <strong className="text-ink">Competitive disadvantage.</strong> Your competitors who have
              invested in ERP are closing their books faster, processing orders more efficiently,
              and making decisions based on real-time data. They can scale without proportionally
              adding headcount. Over time, that operational gap compounds into a strategic
              disadvantage that gets harder to close.
            </p>

            <h2 className="text-headline text-ink mt-10 mb-4">
              The Bottom Line
            </h2>

            <p className="text-body text-ink-soft mb-4">
              An ERP implementation is a real investment that requires real commitment — financial,
              organizational, and cultural. When the timing is right, the returns are real: hours of
              rekeying that disappear, fewer errors to chase, and a month-end that closes in days.
              And a leadership team that can see current numbers without waiting for someone to
              build a spreadsheet.
            </p>

            <p className="text-body-lg text-ink leading-relaxed mb-6 font-medium">
              The question isn&apos;t whether you can afford an ERP. It&apos;s whether you can
              afford to keep running without one — paying the hidden tax of manual processes,
              avoidable errors, and decisions made on data you can&apos;t fully trust.
            </p>
            <div className="mt-10 pt-8 border-t border-line">
              <h3 className="text-title text-ink mb-4">Related reading</h3>
              <ul>
                <li><Link href="/services/business-central" className="inline-flex min-h-[44px] items-center text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700">Learn more about our Business Central implementation services →</Link></li>
                <li><Link href="/blog/business-central-vs-quickbooks" className="inline-flex min-h-[44px] items-center text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700">Business Central vs. QuickBooks: When It&apos;s Time to Upgrade →</Link></li>
                <li><Link href="/contact" className="inline-flex min-h-[44px] items-center text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700">Get in touch for a custom ROI assessment →</Link></li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <CTABanner
        title="Want to understand the ROI for your specific business?"
        subtitle="We'll work through the numbers with you, based on your operations rather than generic benchmarks."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
