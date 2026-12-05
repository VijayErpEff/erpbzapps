import Link from "next/link";
import Hero from "@/components/home/Hero";
import CTABanner from "@/components/ui/CTABanner";
import PhotoFigure from "@/components/ui/PhotoFigure";
import { PHOTOS } from "@/lib/photos";
import { Steps } from "@/app/services/ServiceLayout";

const link = "font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700";

/* Anonymised from real Business Central projects. No client names. */
const work = [
  {
    who: "Prepared-foods manufacturer",
    what: "Allergen tracking on items and printed allergen labels, customer rebates and marketing allowances posted as credit memos, standard cost changes, and migration of masters and open balances.",
  },
  {
    who: "Meat processor",
    what: "Catch weights tracked by case, critical control point checks for food safety, a daily production schedule, EDI, and payment and check export files for their bank.",
  },
  {
    who: "Food distributor",
    what: "EDI shipping methods, cash discounts by customer and by item, department expense allocation, daily invoicing and sales recap reports, and custom check stubs.",
  },
  {
    who: "Industrial equipment dealer",
    what: "A move from spreadsheets including fixed assets, inventory valued by serial number, credit holds, salesperson commissions and their own document layouts.",
  },
  {
    who: "Sales tax",
    what: "An extension that loads tax jurisdictions and rates from a commercial ZIP-code tax service into Business Central and logs every change.",
  },
];

const steps = [
  { title: "Scope", body: "We go through how you quote, buy, make, ship and close the month. You get a written scope and a price for each phase." },
  { title: "Build in a sandbox", body: "Setup, data imports and extensions go into a sandbox your team uses during the project." },
  { title: "Trial migration and go-live", body: "At least one full trial migration with balances reconciled before the real one." },
  { title: "First month-end, then support", body: "We work through the first close with your accounting team, then stay on for support." },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Recent work: the proof, as a plain list */}
      <section className="container-wide pt-section pb-section-sm" aria-labelledby="work-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="work-title" className="text-headline text-ink">Recent Business Central work</h2>
            <p className="mt-3 text-body text-ink-soft max-w-[36ch]">
              A few things our team has built and set up for clients. We leave their names out.
            </p>
          </div>
          <dl className="lg:col-span-8 border-t border-ink">
            {work.map((w) => (
              <div key={w.who} className="grid gap-1 py-5 border-b border-line sm:grid-cols-[13rem_1fr] sm:gap-8">
                <dt className="font-semibold text-ink">{w.who}</dt>
                <dd className="text-body text-ink-soft max-w-[62ch]">{w.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we do: prose beside a photo, Business Central given the most room */}
      <section className="py-section-sm" aria-labelledby="what-title">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:items-start">
          <PhotoFigure
            photo={PHOTOS["distribution-aisle"]}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="lg:col-span-5 lg:-ml-[4vw] xl:-ml-[6vw]"
            imgClassName="aspect-[4/3]"
          />
          <div className="lg:col-span-6 lg:col-start-7 space-y-5 text-body-lg text-ink-soft">
            <h2 id="what-title" className="text-headline text-ink">What we do</h2>
            <p>
              <Link href="/services/business-central" className={link}>Business Central</Link> is most of our work: new
              implementations, migrations, and setups that need fixing. Finance, inventory and warehouse,
              manufacturing, sales tax, bank files and EDI, plus{" "}
              <Link href="/services/custom-development" className={link}>AL extensions</Link> where the standard
              product stops.
            </p>
            <p>
              On the <Link href="/services/salesforce" className={link}>Salesforce</Link> side we set up Sales and
              Service Cloud and connect them to Business Central, so salespeople see credit limits, orders and
              invoices without a Business Central licence.
            </p>
            <p>
              <Link href="/services/ai" className={link}>Copilot and the new agents</Link> in both products can take on
              order entry and invoice capture. We pilot them on your data, with your team reviewing the results, before
              anyone relies on them.
            </p>
            <p>
              After go-live we stay on for <Link href="/services/support" className={link}>support</Link> and
              Microsoft&apos;s twice-yearly updates. We also publish{" "}
              <Link href="/products" className={link}>Business Central apps</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* The most common reason people call right now */}
      <section className="bg-wash border-y border-line py-section-sm" aria-labelledby="gp-title">
        <div className="container-wide grid gap-6 lg:grid-cols-12">
          <h2 id="gp-title" className="lg:col-span-4 text-headline text-ink">Still on Dynamics GP?</h2>
          <div className="lg:col-span-8 space-y-4 text-body-lg text-ink-soft max-w-[64ch]">
            <p>
              Microsoft stopped selling new GP subscriptions on April 1, 2026, and support ends on December 31, 2029.
              Business Central is the usual destination, and the move takes planning: which history to bring, what to
              archive, and which GP add-ons have a Business Central equivalent.
            </p>
            <p>
              <Link href="/services/business-central" className={link}>How a GP migration works</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="container-wide py-section-sm" aria-labelledby="steps-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="steps-title" className="lg:col-span-4 text-headline text-ink">How a project runs</h2>
          <div className="lg:col-span-8">
            <Steps steps={steps} />
          </div>
        </div>
      </section>

      <CTABanner
        title="Tell us what you're running today"
        subtitle="A 30-minute call with someone who would work on your project. Bring the report that never matches or the process that lives in a spreadsheet."
      />
    </>
  );
}
