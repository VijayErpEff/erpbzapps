import Button from "@/components/ui/Button";
import { CONTACT_PHONE, CONTACT_PHONE_E164, CTA_LABEL } from "@/lib/constants";

/*
 * The hero draws the work itself: data moving into Business Central, records syncing
 * with Salesforce, and an agent drafting a document for review. Every label is a real
 * object or feature (record pairs come from our Salesforce Integration app). No figures.
 */

type Dir = "both" | "right" | "left";
const pairs: { bc: string; sf: string; dir: Dir }[] = [
  { bc: "Customer", sf: "Account", dir: "both" },
  { bc: "Contact", sf: "Contact", dir: "both" },
  { bc: "Item", sf: "Product", dir: "right" },
  { bc: "Credit limit and balance", sf: "Account fields", dir: "right" },
  { bc: "Posted invoice", sf: "Invoice and payment status", dir: "right" },
  { bc: "Sales order", sf: "Won opportunity", dir: "left" },
];

const dirLabel: Record<Dir, string> = {
  both: "syncs both ways with",
  right: "sends to",
  left: "is created from",
};

function Connector({ dir, delay }: { dir: Dir; delay: number }) {
  return (
    <span className="flow-line" aria-hidden="true" style={{ ["--flow-delay" as string]: `${delay}ms` }}>
      {dir !== "left" && <span className="flow-dot flow-dot--right" />}
      {dir !== "right" && <span className="flow-dot flow-dot--left" />}
      <span className="flow-head flow-head--right" data-on={dir !== "left"} />
      <span className="flow-head flow-head--left" data-on={dir !== "right"} />
    </span>
  );
}

function Band({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 py-4 sm:py-5 border-t border-brand-700 first:border-t-0 first:pt-0 sm:grid-cols-[5.5rem_1fr] sm:gap-5">
      <p className="text-caption font-semibold text-mark">{label}</p>
      <div>{children}</div>
    </div>
  );
}

function WorkMap() {
  return (
    <figure className="text-canvas">

      <Band label="Move in">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-body">
          <span className="text-brand-200">Dynamics GP</span>
          <span className="text-brand-400" aria-hidden="true">·</span>
          <span className="text-brand-200">NAV</span>
          <span className="text-brand-400" aria-hidden="true">·</span>
          <span className="text-brand-200">QuickBooks</span>
          <Connector dir="right" delay={0} />
          <span className="font-semibold">Business Central</span>
        </p>
      </Band>

      <Band label="Connect">
        <div className="grid grid-cols-[1fr_auto_1fr] gap-x-3 text-caption sm:text-body">
          <p className="pb-2 font-semibold">Business Central</p>
          <span />
          <p className="pb-2 font-semibold text-right">Salesforce</p>
          {pairs.map((p, i) => (
            <div key={p.bc} className="contents">
              <span className="py-1.5 border-t border-brand-700 text-brand-100">{p.bc}</span>
              <span className="flex items-center border-t border-brand-700">
                <Connector dir={p.dir} delay={300 + i * 260} />
                <span className="sr-only">{dirLabel[p.dir]}</span>
              </span>
              <span className="py-1.5 border-t border-brand-700 text-brand-100 text-right">{p.sf}</span>
            </div>
          ))}
        </div>
      </Band>

      <Band label="Automate">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-body">
          <span className="text-brand-200">Order email</span>
          <Connector dir="right" delay={1900} />
          <span className="font-semibold">Sales Order Agent</span>
          <span className="inline-flex items-center gap-3 whitespace-nowrap">
            <Connector dir="right" delay={2200} />
            <span className="text-brand-200">Draft order for review</span>
          </span>
        </p>
      </Band>
      <figcaption className="sr-only">
        What we do: move companies from Dynamics GP, NAV or QuickBooks into Business Central, sync Business Central
        with Salesforce, and set up agents that draft documents for people to review.
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section className="mt-16 bg-brand-800 text-canvas overflow-x-clip" aria-labelledby="hero-title">
      <div className="container-wide grid gap-y-8 pt-9 pb-12 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0 lg:pt-20 lg:pb-24">
        <h1
          id="hero-title"
          className="text-headline sm:text-display lg:text-display-xl lg:col-span-5 lg:row-start-1 lg:self-end max-w-[18ch] lg:max-w-[14ch]"
        >
          Business Central and Salesforce, working as one system
        </h1>

        <div className="rounded-md border border-brand-700 bg-brand-900/40 p-4 sm:p-8 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center lg:-mr-[3vw]">
          <WorkMap />
        </div>

        <div className="lg:col-span-5 lg:row-start-2 lg:pt-6">
          <p className="text-body-lg text-brand-200 max-w-[46ch]">
            We&apos;re a Florida consulting team that also writes the code. We move companies off GP, NAV and
            QuickBooks, connect Business Central to Salesforce so sales and finance see the same customer, and put
            Copilot to work where it holds up.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/contact" variant="mark" size="lg">
              {CTA_LABEL}
            </Button>
            <a
              href={`tel:${CONTACT_PHONE_E164}`}
              className="inline-flex min-h-[44px] items-center text-body font-semibold tabular underline decoration-brand-400 underline-offset-4 hover:decoration-canvas focus-visible:outline-mark"
            >
              or call {CONTACT_PHONE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
