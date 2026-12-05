"use client";

import FadeIn, { FadeInStagger, FadeInChild } from "@/components/ui/FadeIn";
import CTABanner from "@/components/ui/CTABanner";
import Button from "@/components/ui/Button";
import { MicrosoftLogo } from "@/components/svg/PartnerLogos";

/* ------------------------------------------------------------------ */
/*  Offering cards data                                                */
/* ------------------------------------------------------------------ */

const offerings = [
  {
    title: "Implementation & Configuration",
    description:
      "Full setup of Business Central tailored to your financial, inventory, and operational workflows.",
    badge: { color: "var(--c-brand-500)", label: "Go-Live", sublabel: "8-12 weeks" },
  },
  {
    title: "Customization & Extensions",
    description:
      "Custom AL development and Power Platform extensions to fit your unique requirements.",
    badge: { color: "var(--c-brand-300)", label: "AL + Power Platform", sublabel: "Extensible" },
  },
  {
    title: "Migration & Upgrades",
    description:
      "Seamless migration from NAV, GP, QuickBooks, or other systems with zero data loss.",
    badge: { color: "var(--c-copper-500)", label: "Zero Data Loss", sublabel: "Validated" },
  },
  {
    title: "Training & Adoption",
    description:
      "Role-based training to ensure your team is confident and productive from day one.",
    badge: { color: "var(--c-brand-400)", label: "Role-Based", sublabel: "Hands-on" },
  },
  {
    title: "Reporting & Analytics",
    description:
      "Power BI dashboards and custom reports for real-time business intelligence.",
    badge: { color: "var(--c-brand-600)", label: "Power BI", sublabel: "Real-time" },
  },
];

const benefits = [
  {
    text: "Unified financials, inventory, sales, and operations",
    accent: "var(--c-brand-500)",
  },
  {
    text: "Cloud-based with automatic updates",
    accent: "var(--c-brand-300)",
  },
  {
    text: "Deep Microsoft 365 and Teams integration",
    accent: "var(--c-brand-600)",
  },
  {
    text: "Scales as your business grows",
    accent: "var(--c-brand-400)",
  },
];

/* ------------------------------------------------------------------ */
/*  Inline SVG illustrations for each offering card                    */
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
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="white"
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
        stroke="var(--c-brand-300)" strokeWidth="1.5" fill="white"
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
        stroke="var(--c-mark)" strokeWidth="1.5" fill="white"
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
        stroke="var(--c-muted)" strokeWidth="1.5" fill="white" strokeDasharray="4 3"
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
        Zero data loss
      </text>

      {/* New system (Business Central) */}
      <rect
        x="180" y="20" width="84" height="80" rx="8"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="white"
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
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="white"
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

function UnifiedSVG() {
  return (
    <svg viewBox="0 0 80 60" fill="none" className="w-full h-full">
      {/* Four connected modules */}
      <rect x="6" y="6" width="28" height="20" rx="4" fill="var(--c-brand-500)" fillOpacity="0.12" stroke="var(--c-brand-500)" strokeWidth="0.8" />
      <text x="12" y="19" fontSize="5" fill="var(--c-brand-500)" fontWeight="600">FIN</text>
      <rect x="46" y="6" width="28" height="20" rx="4" fill="var(--c-brand-300)" fillOpacity="0.12" stroke="var(--c-brand-300)" strokeWidth="0.8" />
      <text x="52" y="19" fontSize="5" fill="var(--c-brand-300)" fontWeight="600">INV</text>
      <rect x="6" y="34" width="28" height="20" rx="4" fill="var(--c-mark)" fillOpacity="0.12" stroke="var(--c-mark)" strokeWidth="0.8" />
      <text x="10" y="47" fontSize="5" fill="var(--c-warning)" fontWeight="600">SALES</text>
      <rect x="46" y="34" width="28" height="20" rx="4" fill="var(--c-copper-500)" fillOpacity="0.12" stroke="var(--c-copper-500)" strokeWidth="0.8" />
      <text x="52" y="47" fontSize="5" fill="var(--c-copper-500)" fontWeight="600">OPS</text>
      {/* Connection lines */}
      <line x1="34" y1="16" x2="46" y2="16" stroke="var(--c-muted)" strokeWidth="0.8" strokeDasharray="2 2" />
      <line x1="34" y1="44" x2="46" y2="44" stroke="var(--c-muted)" strokeWidth="0.8" strokeDasharray="2 2" />
      <line x1="20" y1="26" x2="20" y2="34" stroke="var(--c-muted)" strokeWidth="0.8" strokeDasharray="2 2" />
      <line x1="60" y1="26" x2="60" y2="34" stroke="var(--c-muted)" strokeWidth="0.8" strokeDasharray="2 2" />
    </svg>
  );
}

function CloudSVG() {
  return (
    <svg viewBox="0 0 80 60" fill="none" className="w-full h-full">
      <path
        d="M20 40 Q10 40 10 32 Q10 24 18 24 Q20 16 30 16 Q38 16 40 22 Q42 18 48 18 Q56 18 56 26 Q62 26 62 32 Q62 40 54 40 Z"
        stroke="var(--c-brand-600)" strokeWidth="1.5" fill="var(--c-brand-600)" fillOpacity="0.06"
      />
      {/* Upload arrow */}
      <path d="M36 44 L36 50" stroke="var(--c-brand-300)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M32 48 L36 44 L40 48" stroke="var(--c-brand-300)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Sync circle */}
      <path d="M30 32 A6 6 0 1 1 42 32" stroke="var(--c-brand-500)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M40 29 L42 32 L39 33" stroke="var(--c-brand-500)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function IntegrationSVG() {
  return (
    <svg viewBox="0 0 80 60" fill="none" className="w-full h-full">
      {/* Microsoft 365 icon */}
      <rect x="8" y="14" width="24" height="24" rx="5" fill="var(--c-copper-500)" fillOpacity="0.08" stroke="var(--c-copper-500)" strokeWidth="0.8" />
      <text x="14" y="29" fontSize="5" fill="var(--c-copper-500)" fontWeight="700">365</text>
      {/* Teams icon */}
      <rect x="48" y="14" width="24" height="24" rx="5" fill="var(--c-copper-400)" fillOpacity="0.10" stroke="var(--c-copper-400)" strokeWidth="0.8" />
      <text x="55" y="29" fontSize="4.5" fill="var(--c-copper-400)" fontWeight="700">Teams</text>
      {/* Center hub */}
      <circle cx="40" cy="46" r="8" fill="var(--c-brand-500)" fillOpacity="0.08" stroke="var(--c-brand-500)" strokeWidth="1" />
      <text x="35.5" y="48.5" fontSize="4" fill="var(--c-brand-500)" fontWeight="700">BC</text>
      {/* Connection lines */}
      <line x1="24" y1="38" x2="35" y2="42" stroke="var(--c-muted)" strokeWidth="0.8" strokeDasharray="2 2" />
      <line x1="56" y1="38" x2="45" y2="42" stroke="var(--c-muted)" strokeWidth="0.8" strokeDasharray="2 2" />
    </svg>
  );
}

function ScaleSVG() {
  return (
    <svg viewBox="0 0 80 60" fill="none" className="w-full h-full">
      {/* Growth bars */}
      <rect x="12" y="42" width="8" height="12" rx="2" fill="var(--c-brand-500)" fillOpacity="0.3" />
      <rect x="24" y="34" width="8" height="20" rx="2" fill="var(--c-brand-500)" fillOpacity="0.4" />
      <rect x="36" y="26" width="8" height="28" rx="2" fill="var(--c-brand-300)" fillOpacity="0.5" />
      <rect x="48" y="18" width="8" height="36" rx="2" fill="var(--c-brand-300)" fillOpacity="0.6" />
      <rect x="60" y="10" width="8" height="44" rx="2" fill="var(--c-brand-400)" fillOpacity="0.7" />
      {/* Trend arrow */}
      <path d="M14 40 L64 12" stroke="var(--c-brand-500)" strokeWidth="1.2" strokeDasharray="3 3" fill="none" />
      <path d="M60 10 L66 10 L66 16" stroke="var(--c-brand-500)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Map offering index to illustration component                       */
/* ------------------------------------------------------------------ */

const offeringSVGs = [
  ImplementationSVG,
  CustomizationSVG,
  MigrationSVG,
  TrainingSVG,
  ReportingSVG,
];

const benefitSVGs = [UnifiedSVG, CloudSVG, IntegrationSVG, ScaleSVG];

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function BusinessCentralContent() {
  return (
    <>
      {/* ============================================================ */}
      {/*  HERO                                                         */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden pt-6 pb-10 md:pt-8 md:pb-14">
        <div className="absolute inset-0 opacity-30" />

        <div className="container-main relative z-10 text-center">
          {/* Microsoft badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.04] shadow-card px-4 py-2 mb-7">
            <MicrosoftLogo size={18} />
            <span className="text-[0.75rem] font-semibold text-ink tracking-tight">
              Microsoft Dynamics 365 Business Central
            </span>
          </div>

          <h1 className="text-display text-ink mb-5">
            Run your entire business on{" "}
            <span className="text-brand-600">one platform.</span>
          </h1>

          <p className="text-body-lg text-muted leading-relaxed max-w-2xl mx-auto mb-8">
            An all-in-one ERP that connects financials, sales, operations, and
            supply chain in a single cloud platform. We help you get the most out
            of Business Central — from initial setup to advanced customizations.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href="/contact" size="lg">
              Schedule a Free Consultation
            </Button>
            <Button href="/services" variant="secondary" size="lg">
              All Services
            </Button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  OFFERINGS                                                    */}
      {/* ============================================================ */}
      <section className="py-section bg-white">
        <div className="container-main">
          {/* Section heading — inline, no SectionHeading import */}
          <FadeIn className="text-center mb-12 md:mb-14">
            <p className="text-caption font-semibold text-brand-500 uppercase tracking-widest mb-3">
              What we offer
            </p>
            <h2 className="text-display-sm text-ink mb-4 text-balance">
              Comprehensive Business Central services.
            </h2>
            <p className="text-body-lg text-muted max-w-2xl mx-auto">
              From implementation to optimization — everything you need to run
              your business on a modern ERP platform.
            </p>
          </FadeIn>

          <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {offerings.map((item, index) => {
              const Illustration = offeringSVGs[index];
              return (
                <FadeInChild
                  key={item.title}
                  index={index}
                  className="group rounded-lg shadow-card hover:shadow-card-hover border border-black/[0.04] bg-white transition-shadow duration-500 overflow-hidden"
                >
                  {/* Illustration area */}
                  <div className="h-[140px] bg-wash/50 flex items-center justify-center px-4 overflow-hidden">
                    <Illustration />
                  </div>

                  {/* Card content */}
                  <div className="p-5 md:p-6">
                    {/* Metric badge */}
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="w-[6px] h-[6px] rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.badge.color }}
                      />
                      <span className="text-[0.6875rem] font-semibold text-ink leading-none">
                        {item.badge.label}
                      </span>
                      <span className="text-[0.6875rem] text-muted leading-none">
                        {item.badge.sublabel}
                      </span>
                    </div>

                    <h3 className="text-[1.0625rem] font-semibold text-ink leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[0.8125rem] text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </FadeInChild>
              );
            })}
          </FadeInStagger>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  BENEFITS — dark section                                      */}
      {/* ============================================================ */}
      <section className="py-section bg-ink relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0">
        </div>

        <div className="container-main relative z-10">
          {/* Section heading — inline dark */}
          <FadeIn className="text-center mb-12 md:mb-14">
            <p className="text-caption font-semibold text-brand-400 uppercase tracking-widest mb-3">
              Why Business Central
            </p>
            <h2 className="text-display-sm text-white mb-4 text-balance">
              A modern ERP built for today.
            </h2>
            <p className="text-body-lg text-muted max-w-2xl mx-auto">
              Built for the way businesses actually work — unified, cloud-native,
              and ready to scale.
            </p>
          </FadeIn>

          <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => {
              const BenefitIllustration = benefitSVGs[index];
              return (
                <FadeInChild
                  key={benefit.text}
                  index={index}
                  className="rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-500 overflow-hidden"
                >
                  {/* Small illustration area */}
                  <div className="h-[80px] flex items-center justify-center px-6 pt-2">
                    <BenefitIllustration />
                  </div>

                  <div className="px-5 pb-5">
                    <p className="text-[0.9375rem] text-white font-medium leading-snug">
                      {benefit.text}
                    </p>
                  </div>
                </FadeInChild>
              );
            })}
          </FadeInStagger>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA BANNER                                                   */}
      {/* ============================================================ */}
      <CTABanner
        title="Ready to streamline your operations with Business Central?"
        subtitle="Let's build an ERP that works the way your business does."
        buttonText="Schedule a Free Consultation"
        buttonHref="/contact"
      />
    </>
  );
}
