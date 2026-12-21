import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import { PHOTOS } from "@/lib/photos";
import { ServiceHero, Section, ScopeList, WorkNote, Steps, ProductNote, FaqSection, type Faq } from "../ServiceLayout";

const DESCRIPTION =
  "Business Central implementation, migration from Dynamics GP, NAV and QuickBooks, AL extensions and support for distributors, manufacturers and food companies in the US and Canada.";

export const metadata: Metadata = {
  title: "Business Central implementation and migration",
  description: DESCRIPTION,
  keywords: [
    "Business Central implementation",
    "Dynamics GP to Business Central migration",
    "NAV to Business Central upgrade",
    "QuickBooks to Business Central",
    "Business Central consultant Florida",
    "AL extension development",
  ],
  alternates: { canonical: "https://erpbizapps.com/services/business-central" },
  openGraph: { title: "Business Central implementation and migration | ERP Biz Apps", description: DESCRIPTION, url: "https://erpbizapps.com/services/business-central", type: "website" },
};

const migrations = [
  {
    title: "From Dynamics GP",
    body: (
      <>
        Microsoft stopped selling new GP subscriptions on April 1, 2026 and ends support on December 31, 2029. The
        cloud migration tool moves masters, open receivables and payables, and summarised history. Detailed history
        is better kept in GP or an archive you can still report on, rather than squeezed into Business Central.
      </>
    ),
  },
  {
    title: "From Dynamics NAV",
    body: (
      <>
        Older NAV databases go to Business Central 14 on-premises first, then to the cloud. C/AL customisations have
        to be rewritten as AL extensions, which is a good moment to drop the ones nobody uses any more.
      </>
    ),
  },
  {
    title: "From QuickBooks, Sage or spreadsheets",
    body: (
      <>
        Customers, vendors, items, open AR and AP, opening balances and fixed assets come across through import
        tools we set up for your data, run in a sandbox first and reconciled before go-live.
      </>
    ),
  },
];

const scope = [
  { title: "Finance", body: "Chart of accounts, dimensions, posting groups, approvals, bank reconciliation, multiple entities and consolidation." },
  { title: "Inventory and warehouse", body: "Locations, bins, lot and serial tracking, item charges for landed cost, drop shipments, and basic or advanced warehouse handling depending on your volume." },
  { title: "Manufacturing", body: "Production BOMs, routings and production orders. These need the Premium licence, so we check that before anything is quoted." },
  { title: "Sales tax and banking", body: "US sales tax through an external tax service, positive pay and check exports in your bank's file format." },
  { title: "Add-on apps", body: "EDI, document capture, warehouse scanning and payroll connections. We say plainly when an existing AppSource app beats custom code." },
  { title: "Extensions in AL", body: "When configuration runs out: custom fields, reports, label layouts and processes, written as extensions so Microsoft's updates can install. We keep them current as Microsoft retires old code." },
];

const steps = [
  { title: "Scope", body: "We go through how you quote, buy, make, ship and close the month, and write down what Business Central will do for each. You get a written scope and price per phase." },
  { title: "Build in a sandbox", body: "Setup, data imports and any extensions go into a sandbox your team works in during the project, not only at the end." },
  { title: "Test migration and go-live", body: "At least one full trial migration with reconciled balances before the real one." },
  { title: "First month-end", body: "We work through the first close with your accounting team, then move to support." },
];

const faqs: Faq[] = [
  {
    q: "Essentials or Premium?",
    a: "Essentials covers finance, sales, purchasing, inventory, warehouse and projects. Premium adds manufacturing and service management. Most distributors only need Essentials; most manufacturers need Premium.",
  },
  {
    q: "Online or on-premises?",
    a: "We recommend Business Central online for most companies: Microsoft runs the servers and backups, and Copilot and the agents only run online. On-premises still makes sense in a few cases, and we'll say if yours is one.",
  },
  {
    q: "How long does an implementation take?",
    a: "It depends on the number of companies, warehouses and integrations, and on how clean your data is. The scope phase ends with a schedule, so you have dates before you commit to the build.",
  },
  {
    q: "Do you sell the licences?",
    a: "Ask us on the call. We'll explain where licences come from for your setup and what they cost per user per month.",
  },
];

export default function BusinessCentralPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Business Central" }]} />
      <ServiceHero
        title="Business Central implementation, migration and support"
        intro={
          <p>
            We set up Microsoft Dynamics 365 Business Central for distributors, manufacturers and food companies,
            move them off Dynamics GP, NAV or QuickBooks, and write the AL extensions for what the standard product
            doesn&apos;t cover.
          </p>
        }
        photo={PHOTOS["desk-calculator"]}
      />

      <Section title="Moving to Business Central" lead="Where your data comes from decides most of the migration plan.">
        <ScopeList items={migrations} />
      </Section>

      <Section title="What we set up" tone="wash">
        <ScopeList items={scope} />
      </Section>

      <Section title="From recent work">
        <div className="space-y-10">
          <WorkNote client="Food manufacturer">
            <p>
              Allergen tracking on items with printed allergen labels, customer rebates and marketing allowances posted
              as credit memos, and a standard cost change process. Customers, vendors, items, production BOMs, open
              AR and AP and opening inventory were brought in through import tools built for their data.
            </p>
          </WorkNote>
          <WorkNote client="Industrial equipment dealer">
            <p>
              Migration from spreadsheets, including fixed assets and non-inventory items, inventory valuation by
              serial number, credit holds, salesperson commissions and their own order confirmation, pro forma and
              invoice layouts.
            </p>
          </WorkNote>
        </div>
      </Section>

      <Section title="How a project runs">
        <Steps steps={steps} />
      </Section>

      <Section title="Our own app" tone="wash">
        <ProductNote slug="prepayments">
          If you take deposits from customers or pay suppliers in advance, standard Business Central prepayments get
          awkward with US sales tax and partial shipments. We built an app for that:
        </ProductNote>
        <p className="mt-4 text-body text-ink-soft">
          Need Salesforce too? See <Link href="/services/salesforce" className="font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700">Salesforce and Business Central</Link>.
        </p>
      </Section>

      <FaqSection faqs={faqs} />

      <CTABanner title="Planning a move to Business Central?" subtitle="Tell us what you run today and what isn't working. We'll explain what the move involves." />
    </>
  );
}
