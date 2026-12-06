import Link from "next/link";
import Hero from "@/components/home/Hero";
import CTABanner from "@/components/ui/CTABanner";
import PhotoFigure from "@/components/ui/PhotoFigure";
import { PHOTOS } from "@/lib/photos";

const underline = "underline underline-offset-4 decoration-brand-300 group-hover:decoration-brand-700";
const link =
  "group inline-flex min-h-[44px] items-center gap-2 font-semibold text-brand-700";

/* Dates from Microsoft's Dynamics GP lifecycle announcement. Re-check before editing. */
const gpDates = [
  { date: "April 1, 2026", what: "No new GP subscriptions" },
  { date: "December 31, 2029", what: "Support and tax updates end" },
  { date: "April 30, 2031", what: "Security updates end" },
];

const situations = [
  {
    title: "Sales and finance quote different numbers",
    body: "Salespeople promise ship dates from a CRM that can't see stock, and credit holds surprise everyone. We sync customers, items, credit limits, orders and invoices between Salesforce and Business Central, so the account page shows what finance sees.",
    href: "/services/salesforce",
    cta: "Connecting Salesforce",
  },
  {
    title: "Business Central is live, but people work around it",
    body: "A spreadsheet beside every report, a month-end that takes two weeks, an extension nobody dares update. We go back through the setup, fix what was configured wrong, and write AL extensions for what the standard product doesn't do.",
    href: "/services/business-central",
    cta: "Fixing an existing setup",
  },
  {
    title: "Someone asked whether Copilot can enter orders",
    body: "Some of it can. The Sales Order Agent drafts quotes and orders from email, and the Payables Agent drafts vendor invoices. We pilot them on your data with your team checking every draft, then tell you whether they're ready for your volume.",
    href: "/services/ai",
    cta: "Copilot and agents",
  },
];

/* Anonymised from real Business Central projects. No client names. */
const work = [
  {
    who: "Prepared-foods manufacturer",
    headline: "Allergens on every label, rebates posted as credit memos",
    detail: "Allergen data on items and printed labels, customer rebates and marketing allowances calculated and posted as credit memos, standard cost updates, and a migration of masters and open balances.",
  },
  {
    who: "Meat processor",
    headline: "Invoiced by the weight in the case, not the weight ordered",
    detail: "Catch weights captured per case, food-safety control point checks, a daily production schedule, EDI with customers, and payment and check files in their bank's format.",
  },
  {
    who: "Food distributor",
    headline: "EDI orders in, discounts and expense allocation handled",
    detail: "EDI shipping methods, cash discounts by customer and by item, department expense allocation, daily invoicing and sales recap reports, and custom check stubs.",
  },
  {
    who: "Industrial equipment dealer",
    headline: "From spreadsheets to serial-numbered inventory",
    detail: "Fixed assets and open balances migrated from spreadsheets, inventory valued by serial number, credit holds, salesperson commissions and their own document layouts.",
  },
  {
    who: "Sales tax",
    headline: "Tax rates by ZIP code, loaded instead of retyped",
    detail: "An extension that loads jurisdictions and rates from a commercial ZIP-code tax service into Business Central and logs every change.",
  },
];

const steps = [
  { title: "Scope", body: "We walk through how you quote, buy, make, ship and close the month. You get a written scope and a price per phase." },
  { title: "Build in a sandbox", body: "Setup, imports and extensions go into a sandbox your team works in during the project." },
  { title: "Trial migration", body: "At least one full trial run, with balances reconciled, before the real cut-over." },
  { title: "Go-live and first close", body: "We sit with your accounting team through the first month-end, then stay on for support." },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Situations: the reasons people actually call. GP leads because it has a deadline. */}
      <section className="container-wide pt-section pb-section-sm" aria-labelledby="calls-title">
        <h2 id="calls-title" className="text-display-sm md:text-display text-ink max-w-[20ch]">
          Most people call us about one of these
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-6 lg:row-span-3 lg:sticky lg:top-24 lg:self-start">
            <h3 className="text-display-sm text-ink">Still on Dynamics GP</h3>
            <p className="mt-4 text-body-lg text-ink-soft max-w-[52ch]">
              The deadline sounds far off until you count a scoping phase, a sandbox, trial migrations, and a year-end
              you don&apos;t want to cut over in. We plan which history comes across, what gets archived where you can
              still report on it, and which GP add-ons Business Central already covers.
            </p>
            <ol className="mt-8 border-l-0">
              {gpDates.map((d, i) => (
                <li key={d.date} className="relative grid grid-cols-[1.25rem_1fr] gap-4 pb-6 last:pb-0">
                  <span
                    className={`relative mt-1.5 h-3 w-3 rounded-full border-2 ${i === 1 ? "bg-mark border-ink" : "bg-canvas border-brand-600"}`}
                    aria-hidden="true"
                  />
                  {i < gpDates.length - 1 && (
                    <span className="absolute left-[5px] top-5 bottom-0 w-px bg-line-strong" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-semibold text-ink tabular">{d.date}</p>
                    <p className="text-body text-ink-soft">{d.what}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="/services/business-central" className={`${link} mt-6`}>
              <span className={underline}>Planning a GP migration</span> <span aria-hidden="true">→</span>
            </Link>
          </article>

          {situations.map((s) => (
            <article key={s.title} className="lg:col-span-6 border-t border-ink pt-6">
              <h3 className="text-headline text-ink max-w-[26ch]">{s.title}</h3>
              <p className="mt-3 text-body text-ink-soft max-w-[58ch]">{s.body}</p>
              <Link href={s.href} className={`${link} mt-2`}>
                <span className={underline}>{s.cta}</span> <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Recent work: photo bleeds off the left edge, projects read as short case notes */}
      <section className="bg-wash border-y border-line py-section overflow-x-clip" aria-labelledby="work-title">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 id="work-title" className="text-display-sm md:text-display text-ink">Recent work</h2>
              <p className="mt-4 text-body-lg text-ink-soft max-w-[40ch]">
                Business Central projects our team has delivered. We don&apos;t publish client names, so these are
                described by what the company does.
              </p>
              <PhotoFigure
                photo={PHOTOS["order-picking"]}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="mt-10 hidden lg:block lg:-ml-[6vw]"
                imgClassName="aspect-[4/3]"
              />
            </div>
          </div>
          <ol className="lg:col-span-7 border-t border-ink">
            {work.map((w) => (
              <li key={w.who} className="py-7 border-b border-line-strong">
                <p className="text-caption font-semibold text-brand-700">{w.who}</p>
                <h3 className="mt-2 text-headline text-ink max-w-[30ch]">{w.headline}</h3>
                <p className="mt-3 text-body text-ink-soft max-w-[60ch]">{w.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The differentiator, stated once, with the apps as the evidence */}
      <section className="container-wide py-section" aria-labelledby="code-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 id="code-title" className="lg:col-span-5 text-display-sm md:text-display text-ink max-w-[14ch]">
            The people who scope it write the code
          </h2>
          <div className="lg:col-span-7 space-y-5 text-body-lg text-ink-soft max-w-[60ch]">
            <p>
              There&apos;s no hand-off between the consultant who learns how your business runs and the developer who
              builds the extension. It&apos;s the same small team, so the details you explain once don&apos;t get lost
              on the way to the code.
            </p>
            <p>
              It&apos;s also how our two Business Central apps started: fixes we kept building for clients, turned
              into products. Both are on their way to Microsoft AppSource.
            </p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2 text-body">
              <div className="border-t-2 border-ink pt-4">
                <dt>
                  <Link href="/products/prepayments" className="text-title text-ink underline-offset-4 hover:underline">
                    ERP Prepayments
                  </Link>
                </dt>
                <dd className="mt-2 text-ink-soft">Customer and vendor deposits, from the prepayment invoice to the final application.</dd>
              </div>
              <div className="border-t-2 border-ink pt-4">
                <dt>
                  <Link href="/products/salesforce-integration" className="text-title text-ink underline-offset-4 hover:underline">
                    Salesforce Integration
                  </Link>
                </dt>
                <dd className="mt-2 text-ink-soft">Two-way sync of records, documents and files, with mappings and conflict rules you control.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* A real sequence: horizontal on desktop, joined by one rule */}
      <section className="border-t border-line py-section-sm" aria-labelledby="steps-title">
        <div className="container-wide">
          <h2 id="steps-title" className="text-headline text-ink">How a Business Central project runs</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-brand-600 pt-5">
                <span className="font-display text-display-sm text-brand-600 tabular" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-2 text-title text-ink">{s.title}</h3>
                <p className="mt-2 text-body text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner
        title="Tell us what you're running today"
        subtitle="A 30-minute call with someone who'd work on your project. Bring the report that never matches, or the process that lives in a spreadsheet."
      />
    </>
  );
}
