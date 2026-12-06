import Link from "next/link";
import Hero from "@/components/home/Hero";
import MediaStage from "@/components/ui/MediaStage";
import CTABanner from "@/components/ui/CTABanner";
import { AgentCard, FitCard, MigrationCard, PairsCard } from "@/components/home/Scenes";
import { VIDEOS, type Video } from "@/lib/videos";

const underline = "underline underline-offset-4 decoration-brand-300 group-hover:decoration-brand-700";
const linkCls = "group mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-brand-700";

type Row = {
  id: string;
  title: string;
  body: React.ReactNode;
  href: string;
  cta: string;
  video: Video;
  shape: string;
  overlay: React.ReactNode;
  label: string;
};

/* GP dates from Microsoft's Dynamics GP lifecycle announcement. Re-check before editing. */
const rows: Row[] = [
  {
    id: "migrate",
    title: "Moving off GP, NAV or QuickBooks",
    body: (
      <>
        <p>
          Microsoft stopped selling new Dynamics GP subscriptions on April 1, 2026 and ends support on December 31,
          2029. Most GP companies are planning their move now.
        </p>
        <p>
          We decide with you which history comes across and what goes to an archive you can still report on. Then we
          run at least one full trial migration with balances reconciled, and cut over at a month-end that suits your
          accountants.
        </p>
      </>
    ),
    href: "/services/business-central",
    cta: "How a migration works",
    video: VIDEOS.financeDesk,
    shape: "clip-arch",
    overlay: <MigrationCard />,
    label: "Illustration: a trial migration checklist covering customers and vendors, items, open invoices, opening balances and GP history.",
  },
  {
    id: "connect",
    title: "Salesforce and Business Central that agree",
    body: (
      <>
        <p>
          Salespeople see credit limits, open orders and invoice status on the account, without a Business Central
          licence. Won opportunities become sales orders without anyone retyping them.
        </p>
        <p>We set up Sales Cloud and Service Cloud, or connect the org you already have.</p>
      </>
    ),
    href: "/services/salesforce",
    cta: "Connecting Salesforce",
    video: VIDEOS.laptops,
    shape: "clip-leaf",
    overlay: <PairsCard />,
    label: "Illustration: Business Central customers, items, credit limits and sales orders paired with Salesforce accounts, products, account fields and won opportunities.",
  },
  {
    id: "agents",
    title: "Copilot and agents, piloted on your data",
    body: (
      <>
        <p>
          The Sales Order Agent drafts orders from customer emails. The Payables Agent drafts vendor invoices. On the
          Salesforce side, Agentforce answers within the limits you set.
        </p>
        <p>
          We run them beside your team, who check every draft, until corrections are rare, or until it&apos;s clear
          they aren&apos;t ready for your volume.
        </p>
      </>
    ),
    href: "/services/ai",
    cta: "Copilot and agents",
    video: VIDEOS.review,
    shape: "clip-leaf-r",
    overlay: <AgentCard />,
    label: "Illustration: a customer email, a draft order prepared by the Sales Order Agent, and approval by a person.",
  },
  {
    id: "fit",
    title: "Business Central that fits how you work",
    body: (
      <>
        <p>
          Warehouse picking, lot and serial tracking, production orders, EDI, sales tax and bank files: the areas where
          a default setup leaves people working in spreadsheets.
        </p>
        <p>
          Configuration first. Where the standard product stops, we write AL extensions built so Microsoft&apos;s
          updates still install.
        </p>
      </>
    ),
    href: "/services/custom-development",
    cta: "Extensions and fixes",
    video: VIDEOS.forklift,
    shape: "clip-arch",
    overlay: <FitCard />,
    label: "Illustration: Business Central areas we set up, including warehouse picks, lot tracking, production orders, EDI, sales tax and bank files.",
  },
];

/* Anonymised from real Business Central projects. No client names. */
const work = [
  { who: "Prepared-foods manufacturer", headline: "Allergens on every label, rebates posted as credit memos", detail: "Allergen data on items and printed labels, customer rebates and marketing allowances calculated and posted as credit memos, standard cost updates, and a migration of masters and open balances." },
  { who: "Meat processor", headline: "Invoiced by the weight in the case, not the weight ordered", detail: "Catch weights captured per case, food-safety control point checks, a daily production schedule, EDI with customers, and payment and check files in their bank's format." },
  { who: "Food distributor", headline: "EDI orders in, discounts and expense allocation handled", detail: "EDI shipping methods, cash discounts by customer and by item, department expense allocation, daily invoicing and sales recap reports, and custom check stubs." },
  { who: "Industrial equipment dealer", headline: "From spreadsheets to serial-numbered inventory", detail: "Fixed assets and open balances migrated from spreadsheets, inventory valued by serial number, credit holds, salesperson commissions and their own document layouts." },
  { who: "Sales tax", headline: "Tax rates by ZIP code, loaded instead of retyped", detail: "An extension that loads jurisdictions and rates from a commercial ZIP-code tax service into Business Central and logs every change." },
];

const steps = [
  { title: "Scope", body: "We walk through how you quote, buy, make, ship and close the month. You get a written scope and a price per phase." },
  { title: "Build in a sandbox", body: "Setup, imports and extensions go into a sandbox your team works in during the project." },
  { title: "Trial migration", body: "At least one full trial run, with balances reconciled, before the real cut-over." },
  { title: "Go-live and first close", body: "We sit with your accounting team through the first month-end, then stay on for support." },
];

function Wave({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={`absolute inset-x-0 z-[1] h-10 w-full sm:h-16 ${flip ? "bottom-0 rotate-180" : "top-0"}`}
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 0 H1440 V22 C1200 64, 980 0, 720 30 C460 60, 240 6, 0 40 Z" className="fill-canvas" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      {/* What we do: zig-zag rows, each with its own clip and live overlay */}
      <section className="overflow-x-clip border-t border-line pt-section" aria-labelledby="do-title">
        <div className="container-wide">
          <h2 id="do-title" className="max-w-[18ch] text-display-sm text-ink md:text-display">
            What we do for companies on Business Central
          </h2>
        </div>

        <div className="container-wide mt-12 space-y-20 lg:mt-16 lg:space-y-28">
          {rows.map((r, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={r.id} id={r.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16" aria-labelledby={`${r.id}-title`}>
                <MediaStage
                  video={r.video}
                  label={r.label}
                  controlClassName="top-3 right-3"
                  className={`h-[400px] sm:h-[440px] lg:col-span-7 lg:h-[500px] ${flip ? "lg:order-2 lg:-mr-[4vw]" : "lg:-ml-[4vw]"}`}
                  videoClassName={`${r.shape} overflow-hidden`}
                >
                  {r.overlay}
                </MediaStage>
                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <h3 id={`${r.id}-title`} className="text-display-sm text-ink">{r.title}</h3>
                  <div className="mt-4 max-w-[52ch] space-y-4 text-body-lg text-ink-soft">{r.body}</div>
                  <Link href={r.href} className={linkCls}>
                    <span className={underline}>{r.cta}</span> <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Industries: full-bleed clip between wavy edges */}
      <section className="relative mt-section overflow-hidden" aria-labelledby="ind-title">
        <MediaStage video={VIDEOS.bottling} className="absolute inset-0" controlClassName="bottom-16 right-4 sm:bottom-20">
          <div className="absolute inset-0 bg-brand-950/75" />
        </MediaStage>
        <Wave />
        <Wave flip />
        <div className="container-wide relative z-[2] py-28 text-canvas sm:py-36">
          <h2 id="ind-title" className="max-w-[16ch] text-display-sm md:text-display">Food, manufacturing and distribution</h2>
          <p className="mt-5 max-w-[56ch] text-body-lg text-brand-100">
            Lot tracking and recalls, catch weights, allergens, production orders, landed cost and EDI: the Business
            Central areas our clients lean on most.
          </p>
          <Link href="/industries" className="group mt-6 inline-flex min-h-[44px] items-center gap-2 font-semibold text-mark">
            <span className="underline decoration-mark/50 underline-offset-4 group-hover:decoration-mark">Industries we work in</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Recent work */}
      <section className="py-section" aria-labelledby="work-title">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 id="work-title" className="text-display-sm text-ink md:text-display">Recent work</h2>
              <p className="mt-4 max-w-[40ch] text-body-lg text-ink-soft">
                Business Central projects our team has delivered. We don&apos;t publish client names, so these are
                described by what the company does.
              </p>
            </div>
          </div>
          <ol className="border-t border-ink lg:col-span-7">
            {work.map((w) => (
              <li key={w.who} className="border-b border-line-strong py-7">
                <p className="text-caption font-semibold text-brand-700">{w.who}</p>
                <h3 className="mt-2 max-w-[30ch] text-headline text-ink">{w.headline}</h3>
                <p className="mt-3 max-w-[60ch] text-body text-ink-soft">{w.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The differentiator, with the apps as evidence */}
      <section className="border-y border-line bg-wash py-section" aria-labelledby="code-title">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 id="code-title" className="max-w-[14ch] text-display-sm text-ink md:text-display lg:col-span-5">
            The people who scope it write the code
          </h2>
          <div className="max-w-[60ch] space-y-5 text-body-lg text-ink-soft lg:col-span-7">
            <p>
              There&apos;s no hand-off between the consultant who learns how your business runs and the developer who
              builds the extension. It&apos;s the same small team, so the details you explain once don&apos;t get lost
              on the way to the code.
            </p>
            <p>
              It&apos;s also how our two Business Central apps started: fixes we kept building for clients, turned
              into products. Both are on their way to Microsoft AppSource.
            </p>
            <dl className="mt-8 grid gap-6 text-body sm:grid-cols-2">
              <div className="border-t-2 border-ink pt-4">
                <dt>
                  <Link href="/products/prepayments" className="inline-flex min-h-[44px] items-center text-title text-ink underline-offset-4 hover:underline">ERP Prepayments</Link>
                </dt>
                <dd className="mt-1 text-ink-soft">Customer and vendor deposits, from the prepayment invoice to the final application.</dd>
              </div>
              <div className="border-t-2 border-ink pt-4">
                <dt>
                  <Link href="/products/salesforce-integration" className="inline-flex min-h-[44px] items-center text-title text-ink underline-offset-4 hover:underline">Salesforce Integration</Link>
                </dt>
                <dd className="mt-1 text-ink-soft">Two-way sync of records, documents and files, with mappings and conflict rules you control.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* A real sequence */}
      <section className="py-section-sm" aria-labelledby="steps-title">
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
