import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import { PHOTOS } from "@/lib/photos";
import { ServiceHero, Section, ScopeList, ProductNote, FaqSection, type Faq } from "../ServiceLayout";

const DESCRIPTION =
  "Salesforce Sales Cloud and Service Cloud setup and cleanup for small and mid-size companies, and integration with Microsoft Dynamics 365 Business Central.";

export const metadata: Metadata = {
  title: "Salesforce setup and Business Central integration",
  description: DESCRIPTION,
  keywords: ["Salesforce consultant", "Salesforce Business Central integration", "Sales Cloud setup", "Service Cloud setup", "Salesforce Flow migration"],
  alternates: { canonical: "https://erpbizapps.com/services/salesforce" },
  openGraph: { title: "Salesforce setup and Business Central integration | ERP Biz Apps", description: DESCRIPTION, url: "https://erpbizapps.com/services/salesforce", type: "website" },
};

const scope = [
  { title: "Sales Cloud", body: "Opportunity stages and paths that match how your team sells, lead assignment, quotes, forecasts and the reports the sales manager uses on Monday." },
  { title: "Service Cloud", body: "Cases, queues, entitlements and email-to-case, set up so a customer's history is in one place." },
  { title: "Cleaning up an org", body: "Duplicate accounts and contacts, unused fields, profiles that grew one exception at a time. We move permissions to permission sets and remove what nobody uses." },
  { title: "Automation", body: "Old Workflow Rules and Process Builder automations rebuilt in Flow, which is where Salesforce is putting its support." },
  { title: "Agentforce", body: <>Agents and Prompt Builder templates for sales and service teams. See <Link href="/services/ai" className="font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700">AI in Business Central and Salesforce</Link>.</> },
];

const integration = [
  { title: "What usually syncs", body: "Customers and contacts, items and prices, orders with their lines, invoices and payment status, and attached files. Salespeople see credit limits and open invoices without a Business Central licence." },
  { title: "Which system owns what", body: "We decide field by field which side is the master, so the two systems don't overwrite each other." },
  { title: "How it's connected", body: "Our own Business Central app, or middleware such as Celigo, Boomi or MuleSoft if you already pay for one. We'll compare the costs for your volume." },
  { title: "Salesforce edition", body: "Professional Edition has no API access unless you buy Salesforce's Web Services API add-on. Enterprise and Unlimited include it. Check this before planning any integration." },
];

const faqs: Faq[] = [
  {
    q: "Do you work with orgs someone else set up?",
    a: "Yes, most of the time. We start with a review of the org: objects, automation, permissions and data quality, then agree what to fix first.",
  },
  {
    q: "Do our salespeople need Business Central licences?",
    a: "Not if the information they need is synced into Salesforce. They see customer balances, orders and invoices there, and Business Central stays with the people who post transactions.",
  },
  {
    q: "Can you help with licensing and editions?",
    a: "We'll tell you which edition and add-ons your plans need. You buy them from Salesforce.",
  },
];

export default function SalesforcePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Salesforce" }]} />
      <ServiceHero
        title="Salesforce, set up for your team and connected to Business Central"
        intro={
          <p>
            We configure Sales Cloud and Service Cloud for small and mid-size companies, tidy up orgs that have grown
            messy, and connect Salesforce to Business Central so sales and finance work from the same customers,
            orders and invoices.
          </p>
        }
        photo={PHOTOS["field-delivery"]}
      />

      <Section title="Salesforce work">
        <ScopeList items={scope} />
      </Section>

      <Section title="Connecting Salesforce and Business Central" tone="wash">
        <ScopeList items={integration} />
        <div className="mt-6">
          <ProductNote slug="salesforce-integration">
            Two-way sync configured on Business Central pages, with conflict detection and a log of every change:
          </ProductNote>
        </div>
      </Section>

      <FaqSection faqs={faqs} />

      <CTABanner title="Salesforce and Business Central disagreeing?" subtitle="Tell us which records don't match and where your team works around it." />
    </>
  );
}
