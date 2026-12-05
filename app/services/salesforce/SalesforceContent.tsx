"use client";

import CTABanner from "@/components/ui/CTABanner";
import { SalesforceLogo } from "@/components/svg/PartnerLogos";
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
    <svg viewBox="0 0 280 120" fill="none" className="w-full h-full">
      {/* Background grid lines */}
      <line
        x1="20" y1="30" x2="260" y2="30"
        stroke="var(--c-copper-500)" strokeWidth="0.5" opacity="0.15"
      />
      <line
        x1="20" y1="60" x2="260" y2="60"
        stroke="var(--c-copper-500)" strokeWidth="0.5" opacity="0.15"
      />
      <line
        x1="20" y1="90" x2="260" y2="90"
        stroke="var(--c-copper-500)" strokeWidth="0.5" opacity="0.15"
      />

      {/* CRM Config Screen - Main panel */}
      <rect
        x="30" y="15" width="130" height="90" rx="8"
        fill="var(--c-surface)" stroke="var(--c-copper-500)" strokeWidth="1.5"
      />
      {/* Panel header bar */}
      <rect
        x="30" y="15" width="130" height="18" rx="8"
        fill="var(--c-copper-500)" opacity="0.12"
      />
      {/* Header dots */}
      <circle cx="42" cy="24" r="2.5" fill="var(--c-copper-500)" opacity="0.5" />
      <circle cx="52" cy="24" r="2.5" fill="var(--c-brand-300)" opacity="0.5" />
      <circle cx="62" cy="24" r="2.5" fill="var(--c-brand-500)" opacity="0.4" />

      {/* Form fields in config panel */}
      <rect x="40" y="40" width="55" height="6" rx="3" fill="var(--c-copper-500)" opacity="0.25" />
      <rect x="40" y="52" width="70" height="6" rx="3" fill="var(--c-copper-500)" opacity="0.15" />
      <rect x="40" y="64" width="45" height="6" rx="3" fill="var(--c-brand-300)" opacity="0.2" />
      <rect x="40" y="76" width="60" height="6" rx="3" fill="var(--c-copper-500)" opacity="0.15" />
      {/* Toggle switches */}
      <rect x="120" y="40" width="24" height="10" rx="5" fill="var(--c-brand-300)" opacity="0.35" />
      <circle cx="140" cy="45" r="4" fill="var(--c-brand-300)" opacity="0.6" />
      <rect x="120" y="56" width="24" height="10" rx="5" fill="var(--c-copper-500)" opacity="0.25" />
      <circle cx="140" cy="61" r="4" fill="var(--c-copper-500)" opacity="0.5" />

      {/* Side panel - Sales Cloud */}
      <rect
        x="175" y="20" width="85" height="38" rx="7"
        fill="var(--c-surface)" stroke="var(--c-copper-500)" strokeWidth="1"
      />
      {/* Cloud icon */}
      <path
        d="M198 33c0-3 2.5-5.5 5.5-5.5 2 0 3.7 1 4.6 2.6.7-.3 1.5-.5 2.3-.5 3 0 4.5 2.4 4.5 4.6 0 2.5-2 4.5-4.5 4.5h-9c-2 0-3.4-1.8-3.4-3.5 0-1.2.7-2.2 1.5-2.7z"
        fill="var(--c-copper-500)" opacity="0.3"
      />
      <rect x="185" y="44" width="40" height="4" rx="2" fill="var(--c-copper-500)" opacity="0.2" />
      <rect x="185" y="50" width="28" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.15" />

      {/* Side panel - Service Cloud */}
      <rect
        x="175" y="65" width="85" height="38" rx="7"
        fill="var(--c-surface)" stroke="var(--c-brand-300)" strokeWidth="1"
      />
      {/* Service icon (headset) */}
      <path
        d="M205 76a7 7 0 0 1 14 0v4a7 7 0 0 1-14 0zM203 80v2a3 3 0 0 0 3 3M221 80v2a3 3 0 0 1-3 3"
        stroke="var(--c-brand-300)" strokeWidth="1.5" fill="none" opacity="0.4"
      />
      <rect x="185" y="89" width="35" height="4" rx="2" fill="var(--c-brand-300)" opacity="0.2" />
      <rect x="185" y="95" width="25" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.15" />

      {/* Connecting dotted lines */}
      <line
        x1="160" y1="50" x2="175" y2="39"
        stroke="var(--c-copper-500)" strokeWidth="1" strokeDasharray="3 3" opacity="0.3"
      />
      <line
        x1="160" y1="70" x2="175" y2="84"
        stroke="var(--c-brand-300)" strokeWidth="1" strokeDasharray="3 3" opacity="0.3"
      />
    </svg>
  );
}

function CustomizationSVG() {
  return (
    <svg viewBox="0 0 280 120" fill="none" className="w-full h-full">
      {/* Code editor frame */}
      <rect
        x="25" y="10" width="140" height="100" rx="8"
        fill="var(--c-surface)" stroke="var(--c-brand-500)" strokeWidth="1.5"
      />
      {/* Editor header */}
      <rect
        x="25" y="10" width="140" height="16" rx="8"
        fill="var(--c-brand-500)" opacity="0.08"
      />
      <circle cx="37" cy="18" r="2" fill="var(--c-danger)" opacity="0.5" />
      <circle cx="45" cy="18" r="2" fill="var(--c-warning)" opacity="0.5" />
      <circle cx="53" cy="18" r="2" fill="var(--c-success)" opacity="0.5" />

      {/* Code lines - Apex */}
      <rect x="35" y="32" width="16" height="4" rx="2" fill="var(--c-brand-500)" opacity="0.4" />
      <rect x="55" y="32" width="40" height="4" rx="2" fill="var(--c-copper-500)" opacity="0.25" />
      <rect x="100" y="32" width="20" height="4" rx="2" fill="var(--c-brand-300)" opacity="0.3" />

      <rect x="45" y="42" width="25" height="4" rx="2" fill="var(--c-brand-300)" opacity="0.3" />
      <rect x="75" y="42" width="55" height="4" rx="2" fill="var(--c-muted)" opacity="0.15" />

      <rect x="45" y="52" width="30" height="4" rx="2" fill="var(--c-copper-500)" opacity="0.3" />
      <rect x="80" y="52" width="35" height="4" rx="2" fill="var(--c-brand-500)" opacity="0.2" />

      <rect x="45" y="62" width="50" height="4" rx="2" fill="var(--c-muted)" opacity="0.12" />
      <rect x="35" y="72" width="20" height="4" rx="2" fill="var(--c-brand-500)" opacity="0.4" />

      <rect x="45" y="82" width="35" height="4" rx="2" fill="var(--c-brand-300)" opacity="0.25" />
      <rect x="85" y="82" width="40" height="4" rx="2" fill="var(--c-copper-500)" opacity="0.2" />

      <rect x="35" y="92" width="18" height="4" rx="2" fill="var(--c-brand-500)" opacity="0.35" />

      {/* Lightning Component Builder */}
      <rect
        x="180" y="12" width="80" height="96" rx="8"
        fill="var(--c-surface)" stroke="var(--c-copper-500)" strokeWidth="1.2"
      />
      {/* Component header */}
      <rect
        x="180" y="12" width="80" height="14" rx="8"
        fill="var(--c-copper-500)" opacity="0.1"
      />
      {/* Lightning bolt icon */}
      <path
        d="M215 16 L212 22 L216 22 L213 28"
        stroke="var(--c-copper-500)" strokeWidth="1.5" fill="none"
      />

      {/* Component blocks */}
      <rect x="188" y="32" width="64" height="18" rx="5" fill="var(--c-copper-500)" opacity="0.08" stroke="var(--c-copper-500)" strokeWidth="0.5" />
      <rect x="194" y="37" width="30" height="3" rx="1.5" fill="var(--c-copper-500)" opacity="0.3" />
      <rect x="194" y="43" width="20" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.15" />

      <rect x="188" y="55" width="64" height="18" rx="5" fill="var(--c-brand-300)" opacity="0.08" stroke="var(--c-brand-300)" strokeWidth="0.5" />
      <rect x="194" y="60" width="35" height="3" rx="1.5" fill="var(--c-brand-300)" opacity="0.3" />
      <rect x="194" y="66" width="22" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.15" />

      <rect x="188" y="78" width="64" height="18" rx="5" fill="var(--c-brand-500)" opacity="0.08" stroke="var(--c-brand-500)" strokeWidth="0.5" />
      <rect x="194" y="83" width="28" height="3" rx="1.5" fill="var(--c-brand-500)" opacity="0.3" />
      <rect x="194" y="89" width="18" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.15" />

      {/* Arrow connecting code to components */}
      <path
        d="M165 60 L175 60"
        stroke="var(--c-copper-500)" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.3"
      />
      <polygon
        points="175,57 180,60 175,63"
        fill="var(--c-copper-500)" opacity="0.3"
      />
    </svg>
  );
}

function IntegrationSVG() {
  return (
    <svg viewBox="0 0 280 120" fill="none" className="w-full h-full">
      {/* Central SF Cloud */}
      <path
        d="M120 45c0-5 4-9.5 9.5-9.5 3.5 0 6.5 1.8 8 4.5 1.3-.6 2.7-.9 4.2-.9 5.5 0 8 4.4 8 8.4 0 4.7-3.8 8.5-8.5 8.5-.7 0-1.3-.1-1.9-.2-1.3 2.2-3.8 3.6-6.5 3.6-1.3 0-2.5-.3-3.6-.9-1.4 1.9-3.6 3.2-6.2 3.2-2.8 0-5.3-1.5-6.6-3.8-.6.1-1.2.2-1.8.2-4.3 0-7.8-3.8-7.8-8.5 0-3.5 2.1-6.4 5.1-7.7-.3-.9-.4-1.8-.4-2.8 0-4.5 3.3-8.1 7.3-4.2z"
        fill="var(--c-copper-500)"
      />
      {/* SF text inside cloud */}
      <text x="128" y="52" fontSize="6" fontWeight="700" fill="var(--c-surface)" textAnchor="middle">SF</text>

      {/* Surrounding system nodes */}
      {/* ERP Node - top left */}
      <rect
        x="20" y="10" width="60" height="35" rx="7"
        fill="var(--c-surface)" stroke="var(--c-brand-500)" strokeWidth="1.2"
      />
      <rect x="28" y="18" width="22" height="4" rx="2" fill="var(--c-brand-500)" opacity="0.35" />
      <rect x="28" y="26" width="35" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.15" />
      <rect x="28" y="33" width="28" height="3" rx="1.5" fill="var(--c-brand-500)" opacity="0.15" />

      {/* Marketing - top right */}
      <rect
        x="200" y="10" width="60" height="35" rx="7"
        fill="var(--c-surface)" stroke="var(--c-brand-300)" strokeWidth="1.2"
      />
      <rect x="208" y="18" width="28" height="4" rx="2" fill="var(--c-brand-300)" opacity="0.35" />
      <rect x="208" y="26" width="38" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.15" />
      <rect x="208" y="33" width="25" height="3" rx="1.5" fill="var(--c-brand-300)" opacity="0.15" />

      {/* E-Commerce - bottom left */}
      <rect
        x="20" y="75" width="60" height="35" rx="7"
        fill="var(--c-surface)" stroke="var(--c-copper-500)" strokeWidth="1.2"
      />
      <rect x="28" y="83" width="30" height="4" rx="2" fill="var(--c-copper-500)" opacity="0.35" />
      <rect x="28" y="91" width="40" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.15" />
      <rect x="28" y="98" width="22" height="3" rx="1.5" fill="var(--c-copper-500)" opacity="0.15" />

      {/* Analytics - bottom right */}
      <rect
        x="200" y="75" width="60" height="35" rx="7"
        fill="var(--c-surface)" stroke="var(--c-brand-500)" strokeWidth="1.2"
      />
      {/* Mini bar chart */}
      <rect x="210" y="96" width="6" height="10" rx="1" fill="var(--c-brand-500)" opacity="0.3" />
      <rect x="220" y="90" width="6" height="16" rx="1" fill="var(--c-brand-500)" opacity="0.4" />
      <rect x="230" y="84" width="6" height="22" rx="1" fill="var(--c-brand-500)" opacity="0.5" />
      <rect x="208" y="82" width="30" height="3" rx="1.5" fill="var(--c-brand-500)" opacity="0.2" />

      {/* Connecting lines to central cloud */}
      <line x1="80" y1="27" x2="113" y2="44" stroke="var(--c-brand-500)" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.3" />
      <line x1="200" y1="27" x2="148" y2="44" stroke="var(--c-brand-300)" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.3" />
      <line x1="80" y1="92" x2="113" y2="58" stroke="var(--c-copper-500)" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.3" />
      <line x1="200" y1="92" x2="148" y2="58" stroke="var(--c-brand-500)" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.3" />
    </svg>
  );
}

function DataMigrationSVG() {
  return (
    <svg viewBox="0 0 280 120" fill="none" className="w-full h-full">
      {/* Source data (messy) */}
      <rect
        x="15" y="20" width="70" height="80" rx="7"
        fill="var(--c-surface)" stroke="var(--c-muted)" strokeWidth="1" strokeDasharray="3 2"
      />
      {/* Messy scattered data rows */}
      <rect x="22" y="30" width="40" height="4" rx="2" fill="var(--c-danger)" opacity="0.2" />
      <rect x="25" y="38" width="50" height="4" rx="2" fill="var(--c-muted)" opacity="0.15" />
      <rect x="20" y="46" width="55" height="4" rx="2" fill="var(--c-warning)" opacity="0.2" />
      <rect x="28" y="54" width="30" height="4" rx="2" fill="var(--c-muted)" opacity="0.12" />
      <rect x="22" y="62" width="48" height="4" rx="2" fill="var(--c-danger)" opacity="0.15" />
      <rect x="30" y="70" width="35" height="4" rx="2" fill="var(--c-muted)" opacity="0.1" />
      <rect x="24" y="78" width="42" height="4" rx="2" fill="var(--c-warning)" opacity="0.18" />
      <rect x="26" y="86" width="38" height="4" rx="2" fill="var(--c-muted)" opacity="0.1" />

      {/* Pipeline / transformation funnel */}
      <path
        d="M95 30 L115 30 L125 45 L125 75 L115 90 L95 90 L95 30Z"
        fill="var(--c-copper-500)" opacity="0.08" stroke="var(--c-copper-500)" strokeWidth="1.2"
      />
      {/* Filter/funnel lines inside */}
      <line x1="100" y1="42" x2="120" y2="42" stroke="var(--c-copper-500)" strokeWidth="0.8" opacity="0.3" />
      <line x1="100" y1="52" x2="122" y2="52" stroke="var(--c-copper-500)" strokeWidth="0.8" opacity="0.3" />
      <line x1="100" y1="62" x2="122" y2="62" stroke="var(--c-copper-500)" strokeWidth="0.8" opacity="0.3" />
      <line x1="100" y1="72" x2="120" y2="72" stroke="var(--c-copper-500)" strokeWidth="0.8" opacity="0.3" />
      {/* Checkmark inside funnel */}
      <path
        d="M105 57 L110 62 L118 52"
        stroke="var(--c-brand-300)" strokeWidth="2" fill="none" strokeLinecap="round"
      />

      {/* Arrow flow */}
      <path
        d="M130 60 L140 60"
        stroke="var(--c-copper-500)" strokeWidth="1.5" opacity="0.4"
      />
      <polygon points="140,57 145,60 140,63" fill="var(--c-copper-500)" opacity="0.4" />

      {/* Dedup/merge step */}
      <rect
        x="148" y="35" width="45" height="50" rx="6"
        fill="var(--c-brand-300)" opacity="0.06" stroke="var(--c-brand-300)" strokeWidth="1"
      />
      {/* Merge icon */}
      <path
        d="M162 45 L162 55 M158 48 L162 45 L166 48 M155 65 L162 58 L169 65"
        stroke="var(--c-brand-300)" strokeWidth="1.5" fill="none" strokeLinecap="round"
      />
      <rect x="154" y="72" width="25" height="3" rx="1.5" fill="var(--c-brand-300)" opacity="0.25" />
      <rect x="156" y="78" width="18" height="3" rx="1.5" fill="var(--c-muted)" opacity="0.12" />

      {/* Arrow to clean data */}
      <path
        d="M198 60 L208 60"
        stroke="var(--c-brand-300)" strokeWidth="1.5" opacity="0.4"
      />
      <polygon points="208,57 213,60 208,63" fill="var(--c-brand-300)" opacity="0.4" />

      {/* Clean target data */}
      <rect
        x="215" y="20" width="55" height="80" rx="7"
        fill="var(--c-surface)" stroke="var(--c-copper-500)" strokeWidth="1.5"
      />
      {/* Clean organized rows */}
      <rect x="222" y="30" width="40" height="5" rx="2.5" fill="var(--c-copper-500)" opacity="0.3" />
      <rect x="222" y="40" width="40" height="5" rx="2.5" fill="var(--c-copper-500)" opacity="0.2" />
      <rect x="222" y="50" width="40" height="5" rx="2.5" fill="var(--c-copper-500)" opacity="0.2" />
      <rect x="222" y="60" width="40" height="5" rx="2.5" fill="var(--c-copper-500)" opacity="0.2" />
      <rect x="222" y="70" width="40" height="5" rx="2.5" fill="var(--c-brand-300)" opacity="0.2" />
      <rect x="222" y="80" width="40" height="5" rx="2.5" fill="var(--c-brand-300)" opacity="0.2" />
      {/* SF cloud badge on target */}
      <path
        d="M238 90c0-2 1.5-3.5 3.5-3.5 1.2 0 2.3.6 2.8 1.6.5-.2 1-.3 1.5-.3 2 0 2.8 1.6 2.8 2.8 0 1.6-1.3 2.9-2.9 2.9h-5.4c-1.5 0-2.3-1.2-2.3-2.3z"
        fill="var(--c-copper-500)" opacity="0.4"
      />
    </svg>
  );
}

function AdminSupportSVG() {
  return (
    <svg viewBox="0 0 280 120" fill="none" className="w-full h-full">
      {/* Main dashboard panel */}
      <rect
        x="20" y="10" width="240" height="100" rx="10"
        fill="var(--c-surface)" stroke="var(--c-copper-500)" strokeWidth="1.2"
      />
      {/* Dashboard header */}
      <rect
        x="20" y="10" width="240" height="18" rx="10"
        fill="var(--c-copper-500)" opacity="0.07"
      />
      <circle cx="34" cy="19" r="2.5" fill="var(--c-copper-500)" opacity="0.4" />
      <rect x="42" y="17" width="50" height="4" rx="2" fill="var(--c-copper-500)" opacity="0.15" />

      {/* Health score gauge */}
      <circle
        cx="65" cy="58" r="20"
        stroke="var(--c-line)" strokeWidth="4" fill="none"
      />
      <circle
        cx="65" cy="58" r="20"
        stroke="var(--c-brand-300)" strokeWidth="4" fill="none"
        strokeDasharray="110 126" strokeLinecap="round"
        transform="rotate(-90 65 58)"
      />
      <text x="65" y="56" fontSize="9" fontWeight="700" fill="var(--c-brand-300)" textAnchor="middle">87</text>
      <text x="65" y="65" fontSize="5" fill="var(--c-muted)" textAnchor="middle">Health</text>

      {/* Metric cards row */}
      {/* Active Users */}
      <rect x="100" y="34" width="68" height="30" rx="6" fill="var(--c-copper-500)" opacity="0.06" />
      <text x="108" y="47" fontSize="5" fill="var(--c-muted)">Active Users</text>
      <text x="108" y="58" fontSize="11" fontWeight="700" fill="var(--c-copper-500)">248</text>
      <path d="M145 56 L148 52 L152 54 L156 48 L160 50" stroke="var(--c-brand-300)" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* API Calls */}
      <rect x="175" y="34" width="68" height="30" rx="6" fill="var(--c-brand-300)" opacity="0.06" />
      <text x="183" y="47" fontSize="5" fill="var(--c-muted)">API Calls</text>
      <text x="183" y="58" fontSize="11" fontWeight="700" fill="var(--c-brand-300)">12.4k</text>

      {/* User management row */}
      <rect x="100" y="72" width="143" height="28" rx="6" fill="var(--c-wash)" opacity="0.8" />
      {/* User avatars */}
      <circle cx="114" cy="86" r="7" fill="var(--c-copper-500)" opacity="0.2" />
      <circle cx="114" cy="84" r="2.5" fill="var(--c-copper-500)" opacity="0.4" />
      <path d="M110 90 Q114 88 118 90" fill="var(--c-copper-500)" opacity="0.3" />

      <circle cx="132" cy="86" r="7" fill="var(--c-brand-300)" opacity="0.2" />
      <circle cx="132" cy="84" r="2.5" fill="var(--c-brand-300)" opacity="0.4" />
      <path d="M128 90 Q132 88 136 90" fill="var(--c-brand-300)" opacity="0.3" />

      <circle cx="150" cy="86" r="7" fill="var(--c-brand-500)" opacity="0.2" />
      <circle cx="150" cy="84" r="2.5" fill="var(--c-brand-500)" opacity="0.4" />
      <path d="M146 90 Q150 88 154 90" fill="var(--c-brand-500)" opacity="0.3" />

      {/* Status bars */}
      <rect x="168" y="79" width="60" height="4" rx="2" fill="var(--c-line)" />
      <rect x="168" y="79" width="48" height="4" rx="2" fill="var(--c-brand-300)" opacity="0.5" />
      <rect x="168" y="88" width="60" height="4" rx="2" fill="var(--c-line)" />
      <rect x="168" y="88" width="38" height="4" rx="2" fill="var(--c-copper-500)" opacity="0.5" />

      {/* Sidebar health metrics */}
      <rect x="30" y="82" width="55" height="20" rx="5" fill="var(--c-brand-300)" opacity="0.06" />
      <circle cx="38" cy="92" r="3" fill="var(--c-brand-300)" opacity="0.4" />
      <rect x="44" y="89" width="28" height="3" rx="1.5" fill="var(--c-brand-300)" opacity="0.2" />
      <rect x="44" y="95" width="20" height="2" rx="1" fill="var(--c-muted)" opacity="0.1" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Benefits SVG Illustrations (dark theme)                            */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const offerings: Offering[] = [
  {
    title: "Implementation",
    description:
      "Sales Cloud and Service Cloud set up to match how your team actually sells and supports: stages with real exit criteria, lead routing, case queues, and the dashboards your managers will open every Monday.",
    Illustration: ImplementationSVG,
  },
  {
    title: "Integration with your ERP",
    description:
      "Accounts, contacts, products, orders and invoices kept in step with Business Central, so sales sees credit limits and open balances, and finance sees won deals.",
    Illustration: IntegrationSVG,
  },
  {
    title: "Customization",
    description:
      "Flows, custom objects, Apex and Lightning Web Components where configuration isn't enough. We use clicks before code.",
    Illustration: CustomizationSVG,
  },
  {
    title: "Data migration and cleanup",
    description:
      "Duplicates merged, picklists normalized, owners assigned, and records loaded from spreadsheets or an old CRM with a reconciliation report.",
    Illustration: DataMigrationSVG,
  },
  {
    title: "Admin support",
    description:
      "User setup, permission reviews, release-note checks and small improvements, so your org doesn't drift after go-live.",
    Illustration: AdminSupportSVG,
  },
];

const benefits = [
  {
    title: "One record per customer",
    body: "Calls, emails, opportunities and cases on the same account, visible to sales and service.",
  },
  {
    title: "Less manual follow-up",
    body: "Flows assign leads, create tasks and send reminders, so deals don't stall waiting for someone to remember.",
  },
  {
    title: "Works on the road",
    body: "Field and remote staff use the Salesforce mobile app with the same data and permissions.",
  },
  {
    title: "Room to extend",
    body: "AppExchange packages and custom objects cover needs that come up later, without a new system.",
  },
];

const faqs: Faq[] = [
  {
    q: "What Salesforce work does ERP Biz Apps do?",
    a: "Implementation of Sales Cloud and Service Cloud, customization, data migration, ERP integration and ongoing admin support.",
  },
  {
    q: "How much does a Salesforce implementation cost?",
    a: "It depends on scope. After a short discovery we give you a fixed price per phase, in writing, before any work starts.",
  },
  {
    q: "Can Salesforce connect to Business Central?",
    a: "Yes. We build these integrations, and our Salesforce Integration app for Business Central syncs records, documents and files in both directions.",
  },
];

export default function SalesforceContent() {
  return (
    <>
      <ServiceHero
        mark={<SalesforceLogo size={24} />}
        label="Sales Cloud and Service Cloud"
        title={
          <>
            A CRM that matches <span className="mark">how you sell</span>.
          </>
        }
        intro="Out of the box, Salesforce is a blank form. We configure it around your actual sales and service process, clean up the data going in, and connect it to your ERP so the numbers agree."
        facts={[
          ["Clouds", "Sales, Service"],
          ["Connects to", "Business Central and others"],
          ["Pricing", "Fixed per phase"],
        ]}
      />

      <OfferingSection
        title="What a Salesforce project includes"
        intro="From a first implementation to fixing an org that has drifted."
        items={offerings}
      />

      <BenefitsBand title="What a well-set-up org gives you" items={benefits} />

      <ProductCallout
        slug="salesforce-integration"
        lead="Keep Business Central and Salesforce in sync without middleware: customers, items, orders, invoices and files, with conflict detection and a full audit log."
      />

      <FaqSection faqs={faqs} />

      <CTABanner
        title="Is your Salesforce org working against you?"
        subtitle="We'll look at it with you and say what's worth fixing first."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
