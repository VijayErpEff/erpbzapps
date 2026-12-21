import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import { PHOTOS } from "@/lib/photos";
import { ServiceHero, Section, ScopeList, WorkNote, FaqSection, type Faq } from "../ServiceLayout";

const DESCRIPTION =
  "Business Central integrations: Salesforce, Shopify, EDI, sales tax services, bank files and payroll, built on Business Central's APIs with error logging your team can read.";

export const metadata: Metadata = {
  title: "Business Central integrations",
  description: DESCRIPTION,
  keywords: ["Business Central integration", "Business Central EDI", "Business Central Shopify", "Business Central sales tax integration", "Business Central API"],
  alternates: { canonical: "https://erpbizapps.com/services/integration" },
  openGraph: { title: "Business Central integrations | ERP Biz Apps", description: DESCRIPTION, url: "https://erpbizapps.com/services/integration", type: "website" },
};

const connections = [
  { title: "Salesforce", body: "Customers, items, orders, invoices and files in both directions. See the Salesforce page for how we decide which system owns each field." },
  { title: "Shopify", body: "Microsoft's own Shopify Connector covers most stores. We set it up, and extend it only where your catalogue or fulfilment needs something it doesn't do." },
  { title: "EDI", body: "Purchase orders in, acknowledgements, advance ship notices and invoices out, usually through an EDI provider's Business Central app plus scheduled jobs on your side." },
  { title: "Sales tax", body: "Rate and jurisdiction lookups from an external tax service written into Business Central's tax areas, with a log of every update." },
  { title: "Banks", body: "Positive pay, ACH and check export files in the format your bank asks for." },
  { title: "Payroll and others", body: "Journal imports from payroll providers, and connections to the system nobody else wanted to touch, through Business Central's APIs or files on a schedule." },
];

const faqs: Faq[] = [
  {
    q: "Middleware or direct?",
    a: "Direct API connections are cheaper to run for one or two systems. Middleware such as Celigo or Boomi earns its cost when you have several systems and want one place to watch them. We'll compare both for your case.",
  },
  {
    q: "What happens when a sync fails?",
    a: "Failed records go to a log in Business Central with the reason, and someone on your team gets a notification. Nothing is retried silently forever.",
  },
];

export default function IntegrationPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Integration" }]} />
      <ServiceHero
        title="Business Central integrations"
        intro={<p>We connect Business Central to Salesforce, online stores, EDI trading partners, tax services, banks and payroll, so orders and payments aren&apos;t retyped between systems.</p>}
        photo={PHOTOS["order-picking"]}
      />

      <Section title="Connections we build">
        <ScopeList items={connections} />
      </Section>

      <Section title="From recent work" tone="wash">
        <div className="space-y-10">
          <WorkNote client="Sales tax">
            <p>A Business Central extension that pulls tax jurisdictions and rates from a commercial ZIP-code tax service, creates the tax areas automatically and logs every change for audit.</p>
          </WorkNote>
          <WorkNote client="Food processor">
            <p>EDI end-of-day processing, bank payment and check export files, and production scheduling tied to customer orders.</p>
          </WorkNote>
        </div>
      </Section>

      <FaqSection faqs={faqs} />

      <CTABanner title="Retyping orders or payments between systems?" subtitle="Tell us which systems are involved and what moves between them." />
    </>
  );
}
