"use client";

import CTABanner from "@/components/ui/CTABanner";
import { MicrosoftLogo } from "@/components/svg/PartnerLogos";
import {
  ServiceHero,
  OfferingSection,
  BenefitsBand,
  ProductCallout,
  FaqSection,
  type Offering,
  type Faq,
} from "../ServiceLayout";

/* ------------------------------------------------------------------ */
/*  Illustrations                                                      */
/* ------------------------------------------------------------------ */

function ImplementationSVG() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      className="w-full h-full"
     >
      {/* Dashboard frame */}
      <rect
        x="30" y="10" width="220" height="100" rx="10"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      {/* Top bar */}
      <rect
        x="30" y="10" width="220" height="22" rx="10"
        fill="var(--c-brand-500)" fillOpacity="0.06"
      />
      {/* Window dots */}
      <circle cx="44" cy="21" r="3" fill="var(--c-copper-500)" />
      <circle cx="54" cy="21" r="3" fill="var(--c-mark)" />
      <circle cx="64" cy="21" r="3" fill="var(--c-brand-400)" />
      {/* Sidebar nav */}
      <rect
        x="36" y="38" width="50" height="6" rx="3"
        fill="var(--c-brand-500)" fillOpacity="0.15"
      />
      <rect
        x="36" y="50" width="42" height="6" rx="3"
        fill="var(--c-brand-500)" fillOpacity="0.10"
      />
      <rect
        x="36" y="62" width="46" height="6" rx="3"
        fill="var(--c-brand-500)" fillOpacity="0.10"
      />
      <rect
        x="36" y="74" width="38" height="6" rx="3"
        fill="var(--c-brand-500)" fillOpacity="0.10"
      />
      {/* Main content: gear icon */}
      <path
        d="M152 60 l4-2 l2-4 l2 0 l2 4 l4 2 l0 4 l-4 2 l-2 4 l-2 0 l-2-4 l-4-2z"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="var(--c-brand-500)" fillOpacity="0.08"
      />
      <circle
        cx="158" cy="62" r="4"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="none"
      />
      {/* Config panel lines */}
      <rect
        x="180" y="44" width="56" height="7" rx="3.5"
        fill="var(--c-brand-300)" fillOpacity="0.12"
      />
      <rect
        x="180" y="56" width="48" height="7" rx="3.5"
        fill="var(--c-brand-500)" fillOpacity="0.12"
      />
      <rect
        x="180" y="68" width="52" height="7" rx="3.5"
        fill="var(--c-brand-400)" fillOpacity="0.12"
      />
      <rect
        x="180" y="80" width="44" height="7" rx="3.5"
        fill="var(--c-mark)" fillOpacity="0.12"
      />
      {/* Toggle switches */}
      <rect x="224" y="45" width="16" height="5" rx="2.5" fill="var(--c-brand-300)" fillOpacity="0.5" />
      <circle cx="237" cy="47.5" r="3.5" fill="var(--c-brand-300)" />
      <rect x="224" y="57" width="16" height="5" rx="2.5" fill="var(--c-brand-500)" fillOpacity="0.5" />
      <circle cx="237" cy="59.5" r="3.5" fill="var(--c-brand-500)" />
    </svg>
  );
}

function CustomizationSVG() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      className="w-full h-full"
     >
      {/* Code editor frame */}
      <rect
        x="20" y="8" width="140" height="104" rx="8"
        stroke="var(--c-brand-300)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      {/* Editor top bar */}
      <rect
        x="20" y="8" width="140" height="18" rx="8"
        fill="var(--c-brand-300)" fillOpacity="0.06"
      />
      <text x="40" y="20" fontSize="7" fill="var(--c-brand-300)" fontWeight="600" fontFamily="monospace">
        Extension.al
      </text>
      {/* AL code lines */}
      <rect x="28" y="32" width="36" height="4" rx="2" fill="var(--c-brand-500)" fillOpacity="0.25" />
      <rect x="68" y="32" width="52" height="4" rx="2" fill="var(--c-brand-300)" fillOpacity="0.20" />
      <rect x="36" y="40" width="28" height="4" rx="2" fill="var(--c-copper-500)" fillOpacity="0.20" />
      <rect x="68" y="40" width="72" height="4" rx="2" fill="var(--c-muted)" fillOpacity="0.15" />
      <rect x="36" y="48" width="24" height="4" rx="2" fill="var(--c-brand-400)" fillOpacity="0.25" />
      <rect x="64" y="48" width="44" height="4" rx="2" fill="var(--c-muted)" fillOpacity="0.15" />
      <rect x="36" y="56" width="32" height="4" rx="2" fill="var(--c-brand-500)" fillOpacity="0.25" />
      <rect x="72" y="56" width="58" height="4" rx="2" fill="var(--c-brand-300)" fillOpacity="0.15" />
      <rect x="36" y="64" width="20" height="4" rx="2" fill="var(--c-mark)" fillOpacity="0.25" />
      <rect x="60" y="64" width="48" height="4" rx="2" fill="var(--c-muted)" fillOpacity="0.12" />
      <rect x="28" y="72" width="30" height="4" rx="2" fill="var(--c-brand-500)" fillOpacity="0.25" />

      {/* Power Platform block */}
      <rect
        x="176" y="14" width="88" height="92" rx="8"
        stroke="var(--c-mark)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      <text x="186" y="30" fontSize="6.5" fill="var(--c-mark)" fontWeight="600">
        Power Platform
      </text>
      {/* Power Apps icon block */}
      <rect x="184" y="38" width="32" height="24" rx="5" fill="var(--c-copper-600)" fillOpacity="0.08" stroke="var(--c-copper-600)" strokeWidth="0.8" />
      <text x="192" y="54" fontSize="5.5" fill="var(--c-copper-600)" fontWeight="600">
        Apps
      </text>
      {/* Power Automate icon block */}
      <rect x="222" y="38" width="34" height="24" rx="5" fill="var(--c-brand-500)" fillOpacity="0.08" stroke="var(--c-brand-500)" strokeWidth="0.8" />
      <text x="225" y="54" fontSize="5" fill="var(--c-brand-500)" fontWeight="600">
        Automate
      </text>
      {/* Power BI icon block */}
      <rect x="184" y="68" width="32" height="24" rx="5" fill="var(--c-mark)" fillOpacity="0.10" stroke="var(--c-mark)" strokeWidth="0.8" />
      <text x="196" y="84" fontSize="5.5" fill="var(--c-warning)" fontWeight="600">
        BI
      </text>
      {/* Copilot block */}
      <rect x="222" y="68" width="34" height="24" rx="5" fill="var(--c-brand-300)" fillOpacity="0.08" stroke="var(--c-brand-300)" strokeWidth="0.8" />
      <text x="225" y="84" fontSize="5" fill="var(--c-brand-300)" fontWeight="600">
        Copilot
      </text>

      {/* Connection arrow */}
      <path
        d="M162 60 L174 60"
        stroke="var(--c-muted)" strokeWidth="1.2" strokeDasharray="3 3"
        opacity="0.5"
      />
      <path
        d="M171 56 L176 60 L171 64"
        stroke="var(--c-muted)" strokeWidth="1.2" fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

function MigrationSVG() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      className="w-full h-full"
     >
      {/* Old system (QuickBooks-style) */}
      <rect
        x="16" y="20" width="84" height="80" rx="8"
        stroke="var(--c-muted)" strokeWidth="1.5" fill="var(--c-surface)" strokeDasharray="4 3"
      />
      <text x="30" y="38" fontSize="7" fill="var(--c-muted)" fontWeight="600" opacity="0.7">
        Legacy ERP
      </text>
      {/* Old data rows */}
      <rect x="24" y="46" width="64" height="5" rx="2.5" fill="var(--c-muted)" fillOpacity="0.12" />
      <rect x="24" y="55" width="56" height="5" rx="2.5" fill="var(--c-muted)" fillOpacity="0.10" />
      <rect x="24" y="64" width="60" height="5" rx="2.5" fill="var(--c-muted)" fillOpacity="0.10" />
      <rect x="24" y="73" width="48" height="5" rx="2.5" fill="var(--c-muted)" fillOpacity="0.08" />
      <rect x="24" y="82" width="52" height="5" rx="2.5" fill="var(--c-muted)" fillOpacity="0.08" />

      {/* Flow arrows */}
      <path
        d="M108 60 L172 60"
        stroke="var(--c-brand-500)" strokeWidth="1.5" strokeDasharray="6 4"
      />
      {/* Arrow head */}
      <path
        d="M168 55 L175 60 L168 65"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Migration label */}
      <text x="122" y="52" fontSize="5.5" fill="var(--c-brand-500)" fontWeight="600">
        Reconciled
      </text>

      {/* New system (Business Central) */}
      <rect
        x="180" y="20" width="84" height="80" rx="8"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      {/* BC header with MS colors */}
      <rect x="180" y="20" width="84" height="18" rx="8" fill="var(--c-brand-500)" fillOpacity="0.06" />
      {/* MS squares in header */}
      <rect x="188" y="24" width="4.5" height="4.5" rx="0.8" fill="var(--c-copper-500)" />
      <rect x="193.5" y="24" width="4.5" height="4.5" rx="0.8" fill="var(--c-brand-400)" />
      <rect x="188" y="29.5" width="4.5" height="4.5" rx="0.8" fill="var(--c-brand-600)" />
      <rect x="193.5" y="29.5" width="4.5" height="4.5" rx="0.8" fill="var(--c-mark)" />
      <text x="204" y="32" fontSize="6" fill="var(--c-brand-500)" fontWeight="600">
        Business Central
      </text>
      {/* New organized data */}
      <rect x="188" y="46" width="64" height="5" rx="2.5" fill="var(--c-brand-500)" fillOpacity="0.15" />
      <rect x="188" y="55" width="56" height="5" rx="2.5" fill="var(--c-brand-300)" fillOpacity="0.15" />
      <rect x="188" y="64" width="60" height="5" rx="2.5" fill="var(--c-brand-400)" fillOpacity="0.15" />
      <rect x="188" y="73" width="48" height="5" rx="2.5" fill="var(--c-mark)" fillOpacity="0.15" />
      <rect x="188" y="82" width="52" height="5" rx="2.5" fill="var(--c-brand-600)" fillOpacity="0.15" />
      {/* Check marks */}
      <path d="M254 47 l2 2 l4-4" stroke="var(--c-brand-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M254 56 l2 2 l4-4" stroke="var(--c-brand-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M254 65 l2 2 l4-4" stroke="var(--c-brand-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TrainingSVG() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      className="w-full h-full"
     >
      {/* Person 1 - completed */}
      <circle cx="52" cy="38" r="12" fill="var(--c-brand-400)" fillOpacity="0.10" stroke="var(--c-brand-400)" strokeWidth="1.2" />
      <circle cx="52" cy="34" r="4" fill="var(--c-brand-400)" fillOpacity="0.4" />
      <path d="M44 46 Q48 52 52 48 Q56 52 60 46" stroke="var(--c-brand-400)" strokeWidth="1.2" fill="none" />
      {/* Progress bar 1 - full */}
      <rect x="28" y="58" width="48" height="5" rx="2.5" fill="var(--c-line)" />
      <rect x="28" y="58" width="48" height="5" rx="2.5" fill="var(--c-brand-400)" fillOpacity="0.6" />
      <text x="36" y="74" fontSize="5.5" fill="var(--c-brand-400)" fontWeight="600">
        100% done
      </text>

      {/* Person 2 - in progress */}
      <circle cx="140" cy="38" r="12" fill="var(--c-brand-500)" fillOpacity="0.10" stroke="var(--c-brand-500)" strokeWidth="1.2" />
      <circle cx="140" cy="34" r="4" fill="var(--c-brand-500)" fillOpacity="0.4" />
      <path d="M132 46 Q136 52 140 48 Q144 52 148 46" stroke="var(--c-brand-500)" strokeWidth="1.2" fill="none" />
      {/* Progress bar 2 - 70% */}
      <rect x="116" y="58" width="48" height="5" rx="2.5" fill="var(--c-line)" />
      <rect x="116" y="58" width="34" height="5" rx="2.5" fill="var(--c-brand-500)" fillOpacity="0.6" />
      <text x="126" y="74" fontSize="5.5" fill="var(--c-brand-500)" fontWeight="600">
        70% done
      </text>

      {/* Person 3 - starting */}
      <circle cx="228" cy="38" r="12" fill="var(--c-brand-300)" fillOpacity="0.10" stroke="var(--c-brand-300)" strokeWidth="1.2" />
      <circle cx="228" cy="34" r="4" fill="var(--c-brand-300)" fillOpacity="0.4" />
      <path d="M220 46 Q224 52 228 48 Q232 52 236 46" stroke="var(--c-brand-300)" strokeWidth="1.2" fill="none" />
      {/* Progress bar 3 - 30% */}
      <rect x="204" y="58" width="48" height="5" rx="2.5" fill="var(--c-line)" />
      <rect x="204" y="58" width="14" height="5" rx="2.5" fill="var(--c-brand-300)" fillOpacity="0.6" />
      <text x="214" y="74" fontSize="5.5" fill="var(--c-brand-300)" fontWeight="600">
        30% done
      </text>

      {/* Learning modules at bottom */}
      <rect x="28" y="84" width="56" height="24" rx="5" fill="var(--c-brand-500)" fillOpacity="0.04" stroke="var(--c-brand-500)" strokeWidth="0.8" />
      <text x="34" y="97" fontSize="5" fill="var(--c-brand-500)" fontWeight="500">
        Financials 101
      </text>
      <rect x="92" y="84" width="56" height="24" rx="5" fill="var(--c-brand-300)" fillOpacity="0.04" stroke="var(--c-brand-300)" strokeWidth="0.8" />
      <text x="98" y="97" fontSize="5" fill="var(--c-brand-300)" fontWeight="500">
        Inventory Mgmt
      </text>
      <rect x="156" y="84" width="56" height="24" rx="5" fill="var(--c-mark)" fillOpacity="0.04" stroke="var(--c-mark)" strokeWidth="0.8" />
      <text x="162" y="97" fontSize="5" fill="var(--c-warning)" fontWeight="500">
        Sales Orders
      </text>
      <rect x="220" y="84" width="44" height="24" rx="5" fill="var(--c-copper-500)" fillOpacity="0.04" stroke="var(--c-copper-500)" strokeWidth="0.8" />
      <text x="226" y="97" fontSize="5" fill="var(--c-copper-500)" fontWeight="500">
        Reporting
      </text>
    </svg>
  );
}

function ReportingSVG() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      className="w-full h-full"
     >
      {/* Power BI frame */}
      <rect
        x="16" y="8" width="248" height="104" rx="10"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      {/* Dashboard top bar */}
      <rect x="16" y="8" width="248" height="18" rx="10" fill="var(--c-mark)" fillOpacity="0.08" />
      <text x="30" y="20" fontSize="6.5" fill="var(--c-warning)" fontWeight="700">
        Power BI Dashboard
      </text>
      {/* KPI cards row */}
      <rect x="24" y="32" width="52" height="26" rx="5" fill="var(--c-brand-500)" fillOpacity="0.05" stroke="var(--c-brand-500)" strokeWidth="0.6" />
      <text x="30" y="42" fontSize="4.5" fill="var(--c-muted)" fontWeight="500">
        Revenue
      </text>
      <text x="30" y="52" fontSize="8" fill="var(--c-brand-500)" fontWeight="700">
        $2.4M
      </text>

      <rect x="82" y="32" width="52" height="26" rx="5" fill="var(--c-brand-400)" fillOpacity="0.05" stroke="var(--c-brand-400)" strokeWidth="0.6" />
      <text x="88" y="42" fontSize="4.5" fill="var(--c-muted)" fontWeight="500">
        Margin
      </text>
      <text x="88" y="52" fontSize="8" fill="var(--c-brand-400)" fontWeight="700">
        34.2%
      </text>

      <rect x="140" y="32" width="52" height="26" rx="5" fill="var(--c-brand-300)" fillOpacity="0.05" stroke="var(--c-brand-300)" strokeWidth="0.6" />
      <text x="146" y="42" fontSize="4.5" fill="var(--c-muted)" fontWeight="500">
        Orders
      </text>
      <text x="146" y="52" fontSize="8" fill="var(--c-brand-300)" fontWeight="700">
        1,847
      </text>

      <rect x="198" y="32" width="58" height="26" rx="5" fill="var(--c-copper-500)" fillOpacity="0.05" stroke="var(--c-copper-500)" strokeWidth="0.6" />
      <text x="204" y="42" fontSize="4.5" fill="var(--c-muted)" fontWeight="500">
        Fulfillment
      </text>
      <text x="204" y="52" fontSize="8" fill="var(--c-copper-500)" fontWeight="700">
        97.8%
      </text>

      {/* Bar chart area */}
      <rect x="24" y="64" width="110" height="42" rx="5" fill="var(--c-wash)" fillOpacity="0.5" />
      {/* Chart bars */}
      <rect x="32" y="88" width="8" height="14" rx="1.5" fill="var(--c-brand-500)" fillOpacity="0.6" />
      <rect x="44" y="82" width="8" height="20" rx="1.5" fill="var(--c-brand-500)" fillOpacity="0.7" />
      <rect x="56" y="78" width="8" height="24" rx="1.5" fill="var(--c-brand-300)" fillOpacity="0.7" />
      <rect x="68" y="84" width="8" height="18" rx="1.5" fill="var(--c-brand-300)" fillOpacity="0.6" />
      <rect x="80" y="74" width="8" height="28" rx="1.5" fill="var(--c-brand-400)" fillOpacity="0.7" />
      <rect x="92" y="70" width="8" height="32" rx="1.5" fill="var(--c-brand-400)" fillOpacity="0.8" />
      <rect x="104" y="68" width="8" height="34" rx="1.5" fill="var(--c-brand-500)" />
      <rect x="116" y="72" width="8" height="30" rx="1.5" fill="var(--c-brand-500)" fillOpacity="0.8" />

      {/* Line chart area */}
      <rect x="142" y="64" width="114" height="42" rx="5" fill="var(--c-wash)" fillOpacity="0.5" />
      {/* Trend line */}
      <path
        d="M150 96 L162 90 L174 92 L186 84 L198 80 L210 76 L222 74 L234 70 L246 68"
        stroke="var(--c-brand-500)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Area fill under line */}
      <path
        d="M150 96 L162 90 L174 92 L186 84 L198 80 L210 76 L222 74 L234 70 L246 68 L246 102 L150 102 Z"
        fill="var(--c-brand-500)" fillOpacity="0.06"
      />
      {/* Second trend line */}
      <path
        d="M150 98 L162 95 L174 96 L186 92 L198 88 L210 86 L222 84 L234 82 L246 78"
        stroke="var(--c-brand-300)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3"
      />
      {/* Data points */}
      <circle cx="186" cy="84" r="2.5" fill="var(--c-brand-500)" />
      <circle cx="222" cy="74" r="2.5" fill="var(--c-brand-500)" />
      <circle cx="246" cy="68" r="2.5" fill="var(--c-brand-500)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Small benefit-section SVGs                                         */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const offerings: Offering[] = [
  {
    title: "Implementation and configuration",
    description:
      "Chart of accounts, dimensions, posting groups, number series, approvals and the item, customer and vendor setup your processes need. Configured with your team, tested in a sandbox with your own transactions, then moved to production.",
    Illustration: ImplementationSVG,
  },
  {
    title: "Migration and upgrades",
    description:
      "From QuickBooks, Sage, Dynamics NAV or GP. Opening balances, open documents and history are mapped, loaded and reconciled against the old system before cut-over.",
    Illustration: MigrationSVG,
  },
  {
    title: "Customization in AL",
    description:
      "Extensions for the fields, pages, reports and posting logic that standard Business Central doesn't cover, built to survive Microsoft's monthly updates.",
    Illustration: CustomizationSVG,
  },
  {
    title: "Training by role",
    description:
      "AP clerks, warehouse staff and controllers learn the screens they'll use, on your data, not a generic demo company.",
    Illustration: TrainingSVG,
  },
  {
    title: "Reporting and Power BI",
    description:
      "Account schedules, financial reports and Power BI dashboards built on the numbers your management already asks for.",
    Illustration: ReportingSVG,
  },
];

const benefits = [
  {
    title: "One ledger for everything",
    body: "Sales, purchasing, inventory and jobs post straight to the general ledger. No re-keying between systems at month-end.",
  },
  {
    title: "Microsoft runs the servers",
    body: "Business Central is a Microsoft cloud service with updates applied on a schedule, so there's no server to patch.",
  },
  {
    title: "Works with Microsoft 365",
    body: "Open lists in Excel, look up customers from Outlook and share records in Teams.",
  },
  {
    title: "Room to grow",
    body: "Add users, companies, warehouses and currencies without changing systems.",
  },
];

const faqs: Faq[] = [
  {
    q: "What is Microsoft Dynamics 365 Business Central?",
    a: "Business Central is Microsoft's ERP for small and mid-size businesses. It covers finance, purchasing, sales, inventory, warehousing and projects in one cloud system.",
  },
  {
    q: "How long does a Business Central implementation take?",
    a: "Typically 8 to 16 weeks, depending on scope, the number of companies and how much history needs to be migrated. You get a written plan with dates after discovery.",
  },
  {
    q: "Is Business Central a good fit for a small business?",
    a: "Usually, once you've outgrown entry-level accounting software: when inventory, multiple entities, approvals or month-end close start taking too long. If you haven't, we'll tell you.",
  },
];

export default function BusinessCentralContent() {
  return (
    <>
      <ServiceHero
        mark={<MicrosoftLogo size={24} />}
        label="Microsoft Dynamics 365 Business Central"
        title={
          <>
            One system for the <span className="mark">whole ledger</span>.
          </>
        }
        intro="We set up Business Central around how your company actually posts, move your data over from the old system and reconcile it, and stay on to support it."
        facts={[
          ["Typical project", "8 to 16 weeks"],
          ["Migrates from", "QuickBooks, Sage, NAV, GP"],
          ["Pricing", "Fixed per phase"],
        ]}
      />

      <OfferingSection
        title="What a Business Central project includes"
        intro="Pick the phases you need. Each one is scoped and priced before work starts."
        items={offerings}
      />

      <BenefitsBand
        title="Why companies move to Business Central"
        intro="What usually tips the decision for our clients."
        items={benefits}
      />

      <ProductCallout
        slug="prepayments"
        lead="Deposits and advance payments are awkward in standard Business Central. Our app handles customer and vendor prepayments from the first invoice to the final application."
      />

      <FaqSection faqs={faqs} />

      <CTABanner
        title="Thinking about Business Central?"
        subtitle="Tell us what you run today. We'll tell you what moving would involve, honestly."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
