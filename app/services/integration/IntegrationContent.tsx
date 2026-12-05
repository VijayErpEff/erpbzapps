"use client";

import CTABanner from "@/components/ui/CTABanner";
import {
  ServiceHero,
  OfferingSection,
  ProcessSteps,
  ProductCallout,
  FaqSection,
  type Offering,
  type Faq,
} from "../ServiceLayout";

/* ------------------------------------------------------------------ */
/*  Illustrations                                                      */
/* ------------------------------------------------------------------ */

function BCtoSFIllustration() {
  return (
    <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
      {/* Background grid */}
      <defs>
        <pattern id="bc-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="var(--c-line)" strokeWidth="0.3" fill="none" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#bc-grid)" opacity="0.5" />

      {/* Microsoft Logo Block */}
      <g transform="translate(40, 55)">
        <rect width="70" height="70" rx="14" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.8" />
        <rect x="16" y="16" width="17" height="17" rx="2" fill="var(--c-copper-500)" />
        <rect x="37" y="16" width="17" height="17" rx="2" fill="var(--c-brand-400)" />
        <rect x="16" y="37" width="17" height="17" rx="2" fill="var(--c-brand-600)" />
        <rect x="37" y="37" width="17" height="17" rx="2" fill="var(--c-mark)" />
      </g>
      <text x="75" y="145" textAnchor="middle" fill="var(--c-muted)" fontSize="8" fontWeight="500">Business Central</text>

      {/* Connector Path */}
      <path d="M120 90 C160 90, 160 90, 200 90" stroke="var(--c-line-strong)" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* Bidirectional arrows in center */}
      <g transform="translate(152, 78)">
        <rect width="16" height="24" rx="8" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.6" />
        <path d="M5 86 L8 83 L11 86" transform="translate(0,-70)" stroke="var(--c-brand-500)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path d="M5 90 L8 93 L11 90" transform="translate(0,-70)" stroke="var(--c-brand-300)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Salesforce Cloud Logo Block */}
      <g transform="translate(210, 55)">
        <rect width="70" height="70" rx="14" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.8" />
        <g transform="translate(14, 18)">
          <path
            d="M18 32c-5 0-9-3.2-9-7.5 0-1 .2-2 .6-2.9C8 20.5 7 18.6 7 16.5 7 12.4 10.6 9 15 9c1.8 0 3.4.5 4.8 1.3C21.5 8.9 24 8 26.5 8 33 8 38 12.5 38 18.2c0 1-.1 2-.4 2.9C39.4 22.4 41 24.8 41 27.5 41 31.6 37.4 35 33 35H18v-3z"
            fill="var(--c-copper-500)" transform="scale(0.85) translate(2,-2)"
          />
        </g>
      </g>
      <text x="245" y="145" textAnchor="middle" fill="var(--c-muted)" fontSize="8" fontWeight="500">Salesforce</text>
    </svg>
  );
}

function ERPEcommerceIllustration() {
  return (
    <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
      <defs>
        <pattern id="ec-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="var(--c-line)" strokeWidth="0.3" fill="none" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#ec-grid)" opacity="0.5" />

      {/* ERP Dashboard */}
      <g transform="translate(30, 40)">
        <rect width="90" height="100" rx="12" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.8" />
        {/* Mini chart bars */}
        <rect x="14" y="22" width="10" height="36" rx="3" fill="var(--c-brand-500)" opacity="0.2" />
        <rect x="14" y="38" width="10" height="20" rx="3" fill="var(--c-brand-500)" />
        <rect x="30" y="22" width="10" height="36" rx="3" fill="var(--c-brand-300)" opacity="0.2" />
        <rect x="30" y="30" width="10" height="28" rx="3" fill="var(--c-brand-300)" />
        <rect x="46" y="22" width="10" height="36" rx="3" fill="var(--c-brand-500)" opacity="0.2" />
        <rect x="46" y="34" width="10" height="24" rx="3" fill="var(--c-brand-500)" />
        <rect x="62" y="22" width="10" height="36" rx="3" fill="var(--c-brand-300)" opacity="0.2" />
        <rect x="62" y="26" width="10" height="32" rx="3" fill="var(--c-brand-300)" />
        {/* Header bar */}
        <rect x="14" y="10" width="62" height="6" rx="3" fill="var(--c-wash)" />
        {/* Table rows */}
        <rect x="14" y="68" width="62" height="4" rx="2" fill="var(--c-wash)" />
        <rect x="14" y="78" width="48" height="4" rx="2" fill="var(--c-wash)" />
        <rect x="14" y="88" width="55" height="4" rx="2" fill="var(--c-wash)" />
      </g>
      <text x="75" y="155" textAnchor="middle" fill="var(--c-muted)" fontSize="8" fontWeight="500">ERP System</text>

      {/* Connector */}
      <path d="M130 90 C160 90, 160 90, 190 90" stroke="var(--c-line-strong)" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* Storefront */}
      <g transform="translate(200, 40)">
        <rect width="90" height="100" rx="12" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.8" />
        {/* Awning */}
        <path d="M10 30 Q20 20, 30 30 Q40 20, 50 30 Q60 20, 70 30 Q80 20, 80 30" stroke="var(--c-brand-400)" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Door */}
        <rect x="32" y="50" width="26" height="35" rx="4" fill="var(--c-wash)" stroke="var(--c-line)" strokeWidth="0.5" />
        <circle cx="53" cy="68" r="2" fill="var(--c-line-strong)" />
        {/* Window */}
        <rect x="12" y="50" width="14" height="14" rx="3" fill="var(--c-brand-600)" opacity="0.15" />
        <rect x="64" y="50" width="14" height="14" rx="3" fill="var(--c-brand-600)" opacity="0.15" />
        {/* Shopping bag icon */}
        <g transform="translate(36, 14)">
          <path d="M2 8h14l-1.5 12H3.5L2 8z" fill="var(--c-brand-300)" opacity="0.2" />
          <path d="M6 8V5a3 3 0 016 0v3" stroke="var(--c-brand-300)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
      </g>
      <text x="245" y="155" textAnchor="middle" fill="var(--c-muted)" fontSize="8" fontWeight="500">E-commerce</text>
    </svg>
  );
}

function CRMMarketingIllustration() {
  return (
    <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
      <defs>
        <pattern id="crm-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="var(--c-line)" strokeWidth="0.3" fill="none" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#crm-grid)" opacity="0.5" />

      {/* CRM Pipeline */}
      <g transform="translate(30, 35)">
        <rect width="90" height="110" rx="12" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.8" />
        {/* Pipeline header */}
        <rect x="10" y="10" width="70" height="6" rx="3" fill="var(--c-wash)" />
        {/* Kanban columns */}
        <rect x="10" y="24" width="20" height="76" rx="4" fill="var(--c-brand-500)" opacity="0.06" />
        <rect x="35" y="24" width="20" height="76" rx="4" fill="var(--c-brand-300)" opacity="0.06" />
        <rect x="60" y="24" width="20" height="76" rx="4" fill="var(--c-brand-400)" opacity="0.06" />
        {/* Cards in columns */}
        <rect x="12" y="28" width="16" height="12" rx="3" fill="var(--c-brand-500)" opacity="0.3" />
        <rect x="12" y="44" width="16" height="12" rx="3" fill="var(--c-brand-500)" opacity="0.2" />
        <rect x="12" y="60" width="16" height="12" rx="3" fill="var(--c-brand-500)" opacity="0.15" />
        <rect x="37" y="28" width="16" height="12" rx="3" fill="var(--c-brand-300)" opacity="0.3" />
        <rect x="37" y="44" width="16" height="12" rx="3" fill="var(--c-brand-300)" opacity="0.2" />
        <rect x="62" y="28" width="16" height="12" rx="3" fill="var(--c-brand-400)" opacity="0.3" />
        <rect x="62" y="44" width="16" height="12" rx="3" fill="var(--c-brand-400)" opacity="0.2" />
        {/* Column labels */}
        <text x="20" y="88" textAnchor="middle" fill="var(--c-muted)" fontSize="5">Lead</text>
        <text x="45" y="88" textAnchor="middle" fill="var(--c-muted)" fontSize="5">Qual</text>
        <text x="70" y="88" textAnchor="middle" fill="var(--c-muted)" fontSize="5">Won</text>
      </g>
      <text x="75" y="162" textAnchor="middle" fill="var(--c-muted)" fontSize="8" fontWeight="500">CRM Pipeline</text>

      {/* Connector */}
      <path d="M130 90 C160 90, 160 90, 190 90" stroke="var(--c-line-strong)" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* Marketing Automation */}
      <g transform="translate(200, 35)">
        <rect width="90" height="110" rx="12" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.8" />
        {/* Email icon */}
        <g transform="translate(25, 15)">
          <rect width="40" height="28" rx="4" fill="var(--c-copper-500)" opacity="0.1" stroke="var(--c-copper-500)" strokeWidth="0.5" />
          <path d="M4 6 L20 18 L36 6" stroke="var(--c-copper-500)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
        {/* Campaign rows */}
        <rect x="12" y="52" width="66" height="8" rx="4" fill="var(--c-wash)" />
        <rect x="12" y="52" width="48" height="8" rx="4" fill="var(--c-brand-400)" opacity="0.2" />
        <rect x="12" y="66" width="66" height="8" rx="4" fill="var(--c-wash)" />
        <rect x="12" y="66" width="36" height="8" rx="4" fill="var(--c-brand-600)" opacity="0.2" />
        <rect x="12" y="80" width="66" height="8" rx="4" fill="var(--c-wash)" />
        <rect x="12" y="80" width="55" height="8" rx="4" fill="var(--c-mark)" opacity="0.2" />
        {/* Labels */}
        <text x="14" y="58" fill="var(--c-muted)" fontSize="5">Email</text>
        <text x="14" y="72" fill="var(--c-muted)" fontSize="5">Social</text>
        <text x="14" y="86" fill="var(--c-muted)" fontSize="5">Ads</text>
      </g>
      <text x="245" y="162" textAnchor="middle" fill="var(--c-muted)" fontSize="8" fontWeight="500">Marketing</text>
    </svg>
  );
}

function ERPPayrollIllustration() {
  return (
    <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
      <defs>
        <pattern id="hr-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="var(--c-line)" strokeWidth="0.3" fill="none" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#hr-grid)" opacity="0.5" />

      {/* Finance / ERP */}
      <g transform="translate(30, 40)">
        <rect width="90" height="100" rx="12" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.8" />
        {/* Dollar sign */}
        <g transform="translate(30, 10)">
          <circle cx="15" cy="15" r="14" fill="var(--c-brand-500)" opacity="0.08" />
          <text x="15" y="20" textAnchor="middle" fill="var(--c-brand-500)" fontSize="16" fontWeight="600">$</text>
        </g>
        {/* Ledger lines */}
        <rect x="12" y="48" width="66" height="4" rx="2" fill="var(--c-wash)" />
        <rect x="12" y="58" width="50" height="4" rx="2" fill="var(--c-wash)" />
        <rect x="12" y="68" width="58" height="4" rx="2" fill="var(--c-wash)" />
        <rect x="12" y="78" width="42" height="4" rx="2" fill="var(--c-wash)" />
        {/* Amount badges */}
        <rect x="60" y="48" width="18" height="4" rx="2" fill="var(--c-brand-500)" opacity="0.15" />
        <rect x="60" y="58" width="18" height="4" rx="2" fill="var(--c-brand-300)" opacity="0.15" />
        <rect x="60" y="68" width="18" height="4" rx="2" fill="var(--c-brand-500)" opacity="0.15" />
      </g>
      <text x="75" y="155" textAnchor="middle" fill="var(--c-muted)" fontSize="8" fontWeight="500">Finance / ERP</text>

      {/* Connector */}
      <path d="M130 90 C160 90, 160 90, 190 90" stroke="var(--c-line-strong)" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* HR / Payroll */}
      <g transform="translate(200, 40)">
        <rect width="90" height="100" rx="12" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.8" />
        {/* People icons */}
        <g transform="translate(20, 12)">
          <circle cx="15" cy="10" r="6" fill="var(--c-brand-300)" opacity="0.2" />
          <circle cx="15" cy="10" r="4" fill="var(--c-brand-300)" opacity="0.4" />
          <path d="M5 28 C5 22, 10 18, 15 18 C20 18, 25 22, 25 28" fill="var(--c-brand-300)" opacity="0.15" />
          <circle cx="38" cy="10" r="6" fill="var(--c-brand-500)" opacity="0.2" />
          <circle cx="38" cy="10" r="4" fill="var(--c-brand-500)" opacity="0.4" />
          <path d="M28 28 C28 22, 33 18, 38 18 C43 18, 48 22, 48 28" fill="var(--c-brand-500)" opacity="0.15" />
        </g>
        {/* Payroll items */}
        <rect x="12" y="52" width="66" height="8" rx="4" fill="var(--c-wash)" />
        <rect x="12" y="52" width="52" height="8" rx="4" fill="var(--c-brand-300)" opacity="0.12" />
        <rect x="12" y="66" width="66" height="8" rx="4" fill="var(--c-wash)" />
        <rect x="12" y="66" width="40" height="8" rx="4" fill="var(--c-brand-500)" opacity="0.12" />
        <rect x="12" y="80" width="66" height="8" rx="4" fill="var(--c-wash)" />
        <rect x="12" y="80" width="58" height="8" rx="4" fill="var(--c-brand-300)" opacity="0.12" />
      </g>
      <text x="245" y="155" textAnchor="middle" fill="var(--c-muted)" fontSize="8" fontWeight="500">Payroll & HR</text>
    </svg>
  );
}

function CustomAPIIllustration() {
  return (
    <svg viewBox="0 0 320 180" fill="none" className="w-full h-full">
      <defs>
        <pattern id="api-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="var(--c-line)" strokeWidth="0.3" fill="none" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#api-grid)" opacity="0.5" />

      {/* Central API Hub */}
      <g transform="translate(120, 50)">
        <rect width="80" height="80" rx="16" fill="var(--c-surface)" stroke="var(--c-brand-500)" strokeWidth="1" strokeDasharray="3 2" />
        <text x="40" y="36" textAnchor="middle" fill="var(--c-brand-500)" fontSize="11" fontWeight="700">API</text>
        <text x="40" y="50" textAnchor="middle" fill="var(--c-muted)" fontSize="7">Gateway</text>
        {/* Curly braces icon */}
        <text x="40" y="68" textAnchor="middle" fill="var(--c-brand-500)" fontSize="14" opacity="0.3" fontFamily="monospace">&#123; &#125;</text>
      </g>

      {/* Endpoint nodes - top left */}
      <g transform="translate(30, 25)">
        <rect width="56" height="32" rx="8" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.6" />
        <circle cx="14" cy="16" r="5" fill="var(--c-copper-500)" opacity="0.2" />
        <rect x="24" y="12" width="22" height="3" rx="1.5" fill="var(--c-wash)" />
        <rect x="24" y="18" width="16" height="3" rx="1.5" fill="var(--c-wash)" />
      </g>
      <path d="M86 45 L120 70" stroke="var(--c-line-strong)" strokeWidth="0.8" strokeDasharray="3 2" />

      {/* Endpoint nodes - bottom left */}
      <g transform="translate(30, 120)">
        <rect width="56" height="32" rx="8" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.6" />
        <circle cx="14" cy="16" r="5" fill="var(--c-brand-400)" opacity="0.2" />
        <rect x="24" y="12" width="22" height="3" rx="1.5" fill="var(--c-wash)" />
        <rect x="24" y="18" width="16" height="3" rx="1.5" fill="var(--c-wash)" />
      </g>
      <path d="M86 135 L120 110" stroke="var(--c-line-strong)" strokeWidth="0.8" strokeDasharray="3 2" />

      {/* Endpoint nodes - top right */}
      <g transform="translate(234, 25)">
        <rect width="56" height="32" rx="8" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.6" />
        <circle cx="14" cy="16" r="5" fill="var(--c-brand-600)" opacity="0.2" />
        <rect x="24" y="12" width="22" height="3" rx="1.5" fill="var(--c-wash)" />
        <rect x="24" y="18" width="16" height="3" rx="1.5" fill="var(--c-wash)" />
      </g>
      <path d="M234 45 L200 70" stroke="var(--c-line-strong)" strokeWidth="0.8" strokeDasharray="3 2" />

      {/* Endpoint nodes - bottom right */}
      <g transform="translate(234, 120)">
        <rect width="56" height="32" rx="8" fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth="0.6" />
        <circle cx="14" cy="16" r="5" fill="var(--c-mark)" opacity="0.2" />
        <rect x="24" y="12" width="22" height="3" rx="1.5" fill="var(--c-wash)" />
        <rect x="24" y="18" width="16" height="3" rx="1.5" fill="var(--c-wash)" />
      </g>
      <path d="M234 135 L200 110" stroke="var(--c-line-strong)" strokeWidth="0.8" strokeDasharray="3 2" />
    </svg>
  );
}

/* Approach section illustrations */

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const integrations: Offering[] = [
  {
    title: "Business Central and Salesforce",
    description:
      "Customers, contacts, items, orders and invoices kept in step between the two systems, in both directions. Sales sees balances and credit limits; finance sees won deals without re-keying them.",
    Illustration: BCtoSFIllustration,
  },
  {
    title: "ERP and e-commerce",
    description:
      "Inventory, prices and orders synced with Shopify, WooCommerce or Magento, so stock levels are right and web orders arrive in Business Central ready to ship.",
    Illustration: ERPEcommerceIllustration,
  },
  {
    title: "CRM and marketing automation",
    description:
      "HubSpot, Mailchimp or Marketing Cloud Account Engagement connected to your pipeline, so campaign results show up against real opportunities.",
    Illustration: CRMMarketingIllustration,
  },
  {
    title: "ERP and payroll or HR",
    description: "Employees, timesheets and payroll journals passed between systems instead of typed in twice.",
    Illustration: ERPPayrollIllustration,
  },
  {
    title: "Anything with an API",
    description:
      "Older databases, industry software and in-house tools connected through custom connectors, files or APIs.",
    Illustration: CustomAPIIllustration,
  },
];

const approach = [
  {
    title: "Map the data",
    description:
      "We list every system, record type and field that moves, decide which system owns each one, and agree what happens when both sides change the same record.",
  },
  {
    title: "Build and test",
    description:
      "Connectors with retries, error handling and logging, tested against the failure cases first: missing parents, duplicate keys, locked records, API limits.",
  },
  {
    title: "Monitor and maintain",
    description:
      "Every sync is logged. Failures land in a queue someone can read and fix, and we keep the integration working as both systems update.",
  },
];

const faqs: Faq[] = [
  {
    q: "What systems can you integrate?",
    a: "Business Central and Salesforce most often, plus e-commerce, payroll, shipping, payment and other systems with an API or a file export.",
  },
  {
    q: "How long does an integration project take?",
    a: "Most take 4 to 8 weeks. More systems, more record types or a lot of history to load will add time. You get the estimate in writing after mapping.",
  },
  {
    q: "Real-time or scheduled?",
    a: "Both. Some data needs to move as it changes, other data is fine every 15 minutes or nightly. We pick per record type, based on cost and API limits.",
  },
];

export default function IntegrationContent() {
  return (
    <>
      <ServiceHero
        title={
          <>
            Systems that <span className="mark">agree with each other</span>.
          </>
        }
        intro="When the ERP, the CRM and the web store each hold their own version of a customer or an order, someone spends the week reconciling them. We connect them so each record has one owner and every change is logged."
        facts={[
          ["Typical project", "4 to 8 weeks"],
          ["Most common", "Business Central ↔ Salesforce"],
          ["Pricing", "Fixed per phase"],
        ]}
        ctaText="Get an integration assessment"
      />

      <OfferingSection
        title="What we connect"
        intro="The integrations we build most often."
        items={integrations}
      />

      <ProcessSteps title="How an integration project runs" steps={approach} />

      <ProductCallout
        slug="salesforce-integration"
        lead="For Business Central and Salesforce specifically, our app does this out of the box: configurable mappings, documents with lines, files, conflict detection and rollback."
      />

      <FaqSection faqs={faqs} />

      <CTABanner
        title="Tired of reconciling systems by hand?"
        subtitle="Show us where the numbers disagree. We'll map out the fix."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
