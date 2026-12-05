"use client";

import CTABanner from "@/components/ui/CTABanner";
import Button from "@/components/ui/Button";
import {
  ServiceHero,
  OfferingSection,
  FaqSection,
  type Offering,
  type Faq,
} from "../ServiceLayout";

/* ------------------------------------------------------------------ */
/*  Illustrations                                                      */
/* ------------------------------------------------------------------ */

function HelpdeskSVG() {
  return (
    <svg
      viewBox="0 0 280 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Ticket cards */}
      <rect x="24" y="18" width="112" height="28" rx="6" fill="var(--c-surface)" fillOpacity="0.9" />
      <rect x="24" y="52" width="112" height="28" rx="6" fill="var(--c-surface)" fillOpacity="0.9" />
      <rect x="24" y="86" width="112" height="28" rx="6" fill="var(--c-surface)" fillOpacity="0.7" />

      {/* Status dots */}
      <circle cx="38" cy="32" r="4" fill="var(--c-success)" />
      <circle cx="38" cy="66" r="4" fill="var(--c-warning)" />
      <circle cx="38" cy="100" r="4" fill="var(--c-brand-500)" />

      {/* Ticket text lines */}
      <rect x="48" y="28" width="56" height="3" rx="1.5" fill="var(--c-ink)" fillOpacity="0.5" />
      <rect x="48" y="35" width="38" height="2.5" rx="1.25" fill="var(--c-muted)" fillOpacity="0.4" />
      <rect x="48" y="62" width="62" height="3" rx="1.5" fill="var(--c-ink)" fillOpacity="0.5" />
      <rect x="48" y="69" width="44" height="2.5" rx="1.25" fill="var(--c-muted)" fillOpacity="0.4" />
      <rect x="48" y="96" width="50" height="3" rx="1.5" fill="var(--c-ink)" fillOpacity="0.35" />
      <rect x="48" y="103" width="34" height="2.5" rx="1.25" fill="var(--c-muted)" fillOpacity="0.3" />

      {/* Priority badges */}
      <rect x="112" y="26" width="18" height="12" rx="3" fill="var(--c-brand-100)" />
      <rect x="115" y="30" width="12" height="4" rx="2" fill="var(--c-success)" fillOpacity="0.6" />
      <rect x="112" y="60" width="18" height="12" rx="3" fill="var(--c-copper-100)" />
      <rect x="115" y="64" width="12" height="4" rx="2" fill="var(--c-warning)" fillOpacity="0.6" />

      {/* Detail panel */}
      <rect x="148" y="18" width="108" height="96" rx="8" fill="var(--c-surface)" fillOpacity="0.9" />
      <rect x="160" y="30" width="60" height="4" rx="2" fill="var(--c-ink)" fillOpacity="0.5" />
      <rect x="160" y="40" width="80" height="3" rx="1.5" fill="var(--c-muted)" fillOpacity="0.3" />
      <rect x="160" y="47" width="72" height="3" rx="1.5" fill="var(--c-muted)" fillOpacity="0.3" />
      <rect x="160" y="54" width="64" height="3" rx="1.5" fill="var(--c-muted)" fillOpacity="0.3" />

      {/* Divider */}
      <rect x="160" y="64" width="82" height="1" rx="0.5" fill="var(--c-muted)" fillOpacity="0.15" />

      {/* Chat bubbles */}
      <rect x="160" y="72" width="56" height="14" rx="5" fill="var(--c-brand-500)" fillOpacity="0.1" />
      <rect x="164" y="77" width="36" height="3" rx="1.5" fill="var(--c-brand-500)" fillOpacity="0.5" />
      <rect x="184" y="92" width="56" height="14" rx="5" fill="var(--c-brand-300)" fillOpacity="0.1" />
      <rect x="188" y="97" width="40" height="3" rx="1.5" fill="var(--c-brand-300)" fillOpacity="0.5" />

      {/* Static resolved badge */}
      <g>
        <rect x="204" y="26" width="42" height="16" rx="4" fill="var(--c-brand-100)" />
        <text x="212" y="37" fontSize="7" fontWeight="600" fill="var(--c-success)">
          Resolved
        </text>
      </g>
    </svg>
  );
}

function MonitoringSVG() {
  return (
    <svg
      viewBox="0 0 280 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Main dashboard panel */}
      <rect x="20" y="14" width="240" height="112" rx="10" fill="var(--c-surface)" fillOpacity="0.9" />

      {/* Header bar */}
      <rect x="30" y="22" width="220" height="20" rx="4" fill="var(--c-wash)" />
      <circle cx="40" cy="32" r="3" fill="var(--c-danger)" fillOpacity="0.7" />
      <circle cx="50" cy="32" r="3" fill="var(--c-warning)" fillOpacity="0.7" />
      <circle cx="60" cy="32" r="3" fill="var(--c-success)" fillOpacity="0.7" />
      <rect x="150" y="29" width="40" height="6" rx="3" fill="var(--c-brand-500)" fillOpacity="0.15" />
      <rect x="196" y="29" width="44" height="6" rx="3" fill="var(--c-brand-300)" fillOpacity="0.12" />

      {/* Uptime graph area */}
      <rect x="30" y="50" width="138" height="68" rx="6" fill="var(--c-wash)" fillOpacity="0.6" />

      {/* Y-axis labels */}
      <text x="34" y="60" fontSize="5" fill="var(--c-muted)" fillOpacity="0.6">100%</text>
      <text x="37" y="78" fontSize="5" fill="var(--c-muted)" fillOpacity="0.6">95%</text>
      <text x="37" y="96" fontSize="5" fill="var(--c-muted)" fillOpacity="0.6">90%</text>
      <text x="37" y="113" fontSize="5" fill="var(--c-muted)" fillOpacity="0.6">85%</text>

      {/* Grid lines */}
      <line x1="50" y1="57" x2="162" y2="57" stroke="var(--c-muted)" strokeOpacity="0.08" strokeWidth="0.5" />
      <line x1="50" y1="75" x2="162" y2="75" stroke="var(--c-muted)" strokeOpacity="0.08" strokeWidth="0.5" />
      <line x1="50" y1="93" x2="162" y2="93" stroke="var(--c-muted)" strokeOpacity="0.08" strokeWidth="0.5" />
      <line x1="50" y1="111" x2="162" y2="111" stroke="var(--c-muted)" strokeOpacity="0.08" strokeWidth="0.5" />

      {/* Uptime line chart */}
      <path
        d="M50 60 L66 59 L82 58 L98 60 L108 59 L118 58 L130 59 L142 58 L154 57 L162 58"
        stroke="var(--c-brand-500)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Area fill under line */}
      <path
        d="M50 60 L66 59 L82 58 L98 60 L108 59 L118 58 L130 59 L142 58 L154 57 L162 58 V111 H50 Z"
        fill="url(#uptimeGrad)"
        opacity="0.15"
      />
      <defs>
        <linearGradient id="uptimeGrad" x1="106" y1="57" x2="106" y2="111" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--c-brand-500)" />
          <stop offset="1" stopColor="var(--c-brand-500)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Right side metric cards */}
      <rect x="178" y="50" width="72" height="30" rx="6" fill="var(--c-wash)" fillOpacity="0.6" />
      <text x="186" y="62" fontSize="5.5" fontWeight="500" fill="var(--c-muted)">CPU Usage</text>
      <text x="186" y="74" fontSize="10" fontWeight="700" fill="var(--c-ink)" fillOpacity="0.8">12 %</text>
      <rect x="230" y="66" width="14" height="8" rx="2" fill="var(--c-brand-100)" />
      <text x="233" y="73" fontSize="5" fontWeight="600" fill="var(--c-success)">OK</text>

      <rect x="178" y="86" width="72" height="30" rx="6" fill="var(--c-wash)" fillOpacity="0.6" />
      <text x="186" y="98" fontSize="5.5" fontWeight="500" fill="var(--c-muted)">Memory</text>
      <text x="186" y="110" fontSize="10" fontWeight="700" fill="var(--c-ink)" fillOpacity="0.8">4.2 GB</text>
      <rect x="230" y="102" width="14" height="8" rx="2" fill="var(--c-brand-100)" />
      <text x="233" y="109" fontSize="5" fontWeight="600" fill="var(--c-success)">OK</text>

      {/* Static live indicator */}
      <circle cx="236" cy="32" r="3" fill="var(--c-success)" />
    </svg>
  );
}

function HealthCheckSVG() {
  return (
    <svg
      viewBox="0 0 280 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Report panel */}
      <rect x="30" y="12" width="220" height="116" rx="10" fill="var(--c-surface)" fillOpacity="0.9" />

      {/* Header */}
      <rect x="42" y="22" width="80" height="5" rx="2.5" fill="var(--c-ink)" fillOpacity="0.6" />
      <rect x="42" y="31" width="52" height="3" rx="1.5" fill="var(--c-muted)" fillOpacity="0.35" />

      {/* Score circle */}
      <circle cx="210" cy="36" r="18" stroke="var(--c-wash)" strokeWidth="4" fill="none" />
      <circle
        cx="210"
        cy="36"
        r="18"
        stroke="var(--c-brand-500)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="113"
        strokeDashoffset="4.5"
        style={{ transform: "rotate(-90deg)", transformOrigin: "210px 36px" }}
      />
      <text x="200" y="39" fontSize="11" fontWeight="700" fill="var(--c-ink)" fillOpacity="0.8">96</text>
      <text x="218" y="39" fontSize="6" fontWeight="500" fill="var(--c-muted)">/100</text>

      {/* Divider */}
      <rect x="42" y="46" width="196" height="1" rx="0.5" fill="var(--c-muted)" fillOpacity="0.1" />

      {/* Audit items with checkmarks */}
      {[
        { y: 56, label: "Database Performance", status: "pass" },
        { y: 70, label: "Security Configuration", status: "pass" },
        { y: 84, label: "API Response Times", status: "pass" },
        { y: 98, label: "Data Integrity Checks", status: "warn" },
        { y: 112, label: "Backup Verification", status: "pass" },
      ].map((item) => (
        <g key={item.label}>
          {/* Check or warning icon */}
          {item.status === "pass" ? (
            <g>
              <circle cx="52" cy={item.y + 2} r="5" fill="var(--c-brand-100)" />
              <path
                d={`M${49} ${item.y + 2}L${51} ${item.y + 4}L${55} ${item.y}`}
                stroke="var(--c-success)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          ) : (
            <g>
              <circle cx="52" cy={item.y + 2} r="5" fill="var(--c-copper-100)" />
              <text x="50.5" y={item.y + 5.5} fontSize="8" fontWeight="700" fill="var(--c-warning)">!</text>
            </g>
          )}
          {/* Label */}
          <text x="62" y={item.y + 5} fontSize="6.5" fontWeight="500" fill="var(--c-ink)" fillOpacity="0.6">
            {item.label}
          </text>
          {/* Progress bar bg */}
          <rect x="160" y={item.y} width="66" height="5" rx="2.5" fill="var(--c-wash)" />
          {/* Progress bar fill */}
          <rect
            x="160"
            y={item.y}
            width={item.status === "pass" ? "66" : "50"}
            height="5"
            rx="2.5"
            fill={item.status === "pass" ? "var(--c-brand-500)" : "var(--c-warning)"}
            fillOpacity="0.35"
          />
        </g>
      ))}
    </svg>
  );
}

function TrainingSVG() {
  return (
    <svg
      viewBox="0 0 280 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Main panel */}
      <rect x="20" y="12" width="240" height="116" rx="10" fill="var(--c-surface)" fillOpacity="0.9" />

      {/* Left sidebar — course list */}
      <rect x="28" y="22" width="76" height="98" rx="6" fill="var(--c-wash)" fillOpacity="0.7" />
      <rect x="34" y="28" width="48" height="4" rx="2" fill="var(--c-ink)" fillOpacity="0.45" />

      {/* Course items */}
      {[36, 52, 68, 84].map((y, i) => (
        <g key={y}>
          <rect
            x="34"
            y={y}
            width="64"
            height="12"
            rx="3"
            fill={i === 1 ? "var(--c-brand-500)" : "var(--c-surface)"}
            fillOpacity={i === 1 ? 0.1 : 0.8}
          />
          <rect
            x="38"
            y={y + 3}
            width={32 + i * 4}
            height="2.5"
            rx="1.25"
            fill={i === 1 ? "var(--c-brand-500)" : "var(--c-muted)"}
            fillOpacity={i === 1 ? 0.6 : 0.35}
          />
          <rect
            x="38"
            y={y + 7.5}
            width="20"
            height="2"
            rx="1"
            fill="var(--c-muted)"
            fillOpacity="0.2"
          />
        </g>
      ))}

      {/* Right content — course detail */}
      <rect x="112" y="22" width="140" height="16" rx="3" fill="var(--c-wash)" fillOpacity="0.5" />
      <rect x="120" y="27" width="70" height="4" rx="2" fill="var(--c-ink)" fillOpacity="0.5" />
      <rect x="200" y="27" width="36" height="6" rx="3" fill="var(--c-brand-100)" />
      <text x="207" y="32" fontSize="5" fontWeight="600" fill="var(--c-success)">Active</text>

      {/* Video player placeholder */}
      <rect x="112" y="42" width="140" height="40" rx="6" fill="var(--c-wash)" fillOpacity="0.5" />
      {/* Play button */}
      <circle cx="182" cy="62" r="10" fill="var(--c-brand-500)" fillOpacity="0.12" />
      <path d="M179 57L187 62L179 67Z" fill="var(--c-brand-500)" fillOpacity="0.6" />

      {/* Progress section */}
      <text x="112" y="94" fontSize="5.5" fontWeight="500" fill="var(--c-muted)" fillOpacity="0.7">
        Module Progress
      </text>
      {/* Full progress bar */}
      <rect x="112" y="98" width="140" height="5" rx="2.5" fill="var(--c-wash)" />
      <rect
        x="112"
        y="98"
        width="102"
        height="5"
        rx="2.5"
        fill="url(#progressGrad)"
      />
      <defs>
        <linearGradient id="progressGrad" x1="112" y1="100" x2="252" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--c-brand-500)" />
          <stop offset="1" stopColor="var(--c-brand-300)" />
        </linearGradient>
      </defs>
      <text x="112" y="112" fontSize="5" fontWeight="500" fill="var(--c-muted)" fillOpacity="0.5">
        6 of 8 modules complete
      </text>

      {/* Completion badges */}
      <rect x="112" y="116" width="28" height="10" rx="3" fill="var(--c-brand-500)" fillOpacity="0.08" />
      <text x="117" y="123" fontSize="5" fontWeight="600" fill="var(--c-brand-500)" fillOpacity="0.7">Quiz</text>
      <rect x="144" y="116" width="28" height="10" rx="3" fill="var(--c-brand-300)" fillOpacity="0.08" />
      <text x="149" y="123" fontSize="5" fontWeight="600" fill="var(--c-brand-300)" fillOpacity="0.7">Lab</text>
      <rect x="176" y="116" width="28" height="10" rx="3" fill="var(--c-warning)" fillOpacity="0.08" />
      <text x="181" y="123" fontSize="5" fontWeight="600" fill="var(--c-warning)" fillOpacity="0.7">Cert</text>
    </svg>
  );
}

function EnhancementsSVG() {
  return (
    <svg
      viewBox="0 0 280 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Main panel */}
      <rect x="20" y="12" width="240" height="116" rx="10" fill="var(--c-surface)" fillOpacity="0.9" />

      {/* Timeline header */}
      <rect x="32" y="22" width="60" height="4" rx="2" fill="var(--c-ink)" fillOpacity="0.5" />
      <rect x="32" y="30" width="40" height="3" rx="1.5" fill="var(--c-muted)" fillOpacity="0.3" />

      {/* Horizontal timeline track */}
      <rect x="32" y="52" width="216" height="2" rx="1" fill="var(--c-wash)" />

      {/* Version milestones */}
      {[
        { x: 52, version: "v2.1", label: "Shipped", color: "var(--c-brand-500)", done: true },
        { x: 112, version: "v2.2", label: "Shipped", color: "var(--c-brand-300)", done: true },
        { x: 172, version: "v2.3", label: "Current", color: "var(--c-brand-500)", done: false },
        { x: 228, version: "v2.4", label: "Planned", color: "var(--c-muted)", done: false },
      ].map((m) => (
        <g key={m.version}>
          {/* Milestone dot */}
          <circle cx={m.x} cy="53" r={m.done ? 5 : 4} fill={m.done ? m.color : "var(--c-surface)"} stroke={m.color} strokeWidth="1.5" />
          {m.done && (
            <path
              d={`M${m.x - 2} 53L${m.x} 55L${m.x + 3} 51`}
              stroke="var(--c-surface)"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          )}
          {/* Version label */}
          <text x={m.x - 8} y="46" fontSize="6" fontWeight="600" fill={m.color} fillOpacity={m.done ? 0.8 : 0.5}>
            {m.version}
          </text>
          {/* Status label */}
          <text x={m.x - 8} y="66" fontSize="5" fill="var(--c-muted)" fillOpacity="0.5">
            {m.label}
          </text>
        </g>
      ))}

      {/* Completed progress on timeline */}
      <rect
        x="32"
        y="52"
        width="140"
        height="2"
        rx="1"
        fill="url(#timelineGrad)"
      />
      <defs>
        <linearGradient id="timelineGrad" x1="32" y1="53" x2="172" y2="53" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--c-brand-500)" />
          <stop offset="1" stopColor="var(--c-brand-300)" />
        </linearGradient>
      </defs>

      {/* Feature cards below timeline */}
      <rect x="32" y="76" width="100" height="44" rx="6" fill="var(--c-wash)" fillOpacity="0.6" />
      <rect x="40" y="84" width="50" height="3.5" rx="1.75" fill="var(--c-ink)" fillOpacity="0.45" />
      <rect x="40" y="91" width="78" height="2.5" rx="1.25" fill="var(--c-muted)" fillOpacity="0.3" />
      <rect x="40" y="96" width="66" height="2.5" rx="1.25" fill="var(--c-muted)" fillOpacity="0.3" />
      {/* Tag */}
      <rect x="40" y="104" width="30" height="9" rx="3" fill="var(--c-brand-500)" fillOpacity="0.08" />
      <text x="46" y="111" fontSize="5" fontWeight="500" fill="var(--c-brand-500)" fillOpacity="0.6">Feature</text>
      <rect x="74" y="104" width="18" height="9" rx="3" fill="var(--c-brand-300)" fillOpacity="0.08" />
      <text x="78" y="111" fontSize="5" fontWeight="500" fill="var(--c-brand-300)" fillOpacity="0.6">UX</text>

      <rect x="140" y="76" width="100" height="44" rx="6" fill="var(--c-wash)" fillOpacity="0.6" />
      <rect x="148" y="84" width="56" height="3.5" rx="1.75" fill="var(--c-ink)" fillOpacity="0.45" />
      <rect x="148" y="91" width="74" height="2.5" rx="1.25" fill="var(--c-muted)" fillOpacity="0.3" />
      <rect x="148" y="96" width="60" height="2.5" rx="1.25" fill="var(--c-muted)" fillOpacity="0.3" />
      <rect x="148" y="104" width="38" height="9" rx="3" fill="var(--c-warning)" fillOpacity="0.08" />
      <text x="153" y="111" fontSize="5" fontWeight="500" fill="var(--c-warning)" fillOpacity="0.6">Optimize</text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const services: Offering[] = [
  {
    title: "Helpdesk and fixes",
    description:
      "Your team emails or calls with a question, a posting error or a broken report. It's logged as a ticket, answered by someone who knows your setup, and you can see where it stands.",
    Illustration: HelpdeskSVG,
  },
  {
    title: "Monitoring",
    description: "Job queues, integrations and scheduled tasks watched, so failed syncs and stuck jobs get caught before month-end.",
    Illustration: MonitoringSVG,
  },
  {
    title: "Health checks",
    description:
      "Periodic reviews of permissions, setup, performance and data quality, with a short written list of what to fix.",
    Illustration: HealthCheckSVG,
  },
  {
    title: "Training for new staff",
    description: "Short sessions for new hires and new features, on your own data.",
    Illustration: TrainingSVG,
  },
  {
    title: "Small improvements",
    description:
      "New fields, report changes and workflow tweaks, tested in a sandbox and released on a schedule your team agrees to.",
    Illustration: EnhancementsSVG,
  },
];

const planRows: { label: string; values: [string, string, string] }[] = [
  { label: "Channels", values: ["Email", "Email and phone", "Email, phone, named contact"] },
  { label: "Target first response", values: ["48 hours", "24 hours", "4 hours"] },
  { label: "Coverage", values: ["Business hours", "Business hours", "Business hours, extended for critical issues"] },
  { label: "Health checks", values: ["Monthly", "Every two weeks", "Weekly report"] },
  { label: "Reviews", values: ["Quarterly usage report", "Quarterly optimization review", "Monthly planning session"] },
  { label: "Improvements", values: ["Quoted per request", "Priority scheduling", "Included hours each month"] },
];

const plans = [
  { name: "Essential", note: "Stable systems that need a safety net." },
  { name: "Professional", note: "Growing teams with regular changes." },
  { name: "Premium", note: "Business-critical systems." },
];

const faqs: Faq[] = [
  {
    q: "What does a managed services plan include?",
    a: "Helpdesk for your users, monitoring of jobs and integrations, health checks, Business Central update testing, and small improvements. The table above shows the differences between plans.",
  },
  {
    q: "Do you offer 24/7 support?",
    a: "Our plans cover business hours, Eastern time. Premium can include extended coverage for critical issues; we agree the details with you.",
  },
  {
    q: "Can you support a system someone else implemented?",
    a: "Yes. We start with a health check of the existing Business Central or Salesforce setup, then take over support.",
  },
];

export default function SupportContent() {
  return (
    <>
      <ServiceHero
        title={
          <>
            Go-live is the start, <span className="mark">not the finish</span>.
          </>
        }
        intro="After launch, someone has to answer the questions, watch the integrations, test Microsoft's updates and make the small changes your team asks for. That can be us, on a monthly plan."
        facts={[
          ["Platforms", "Business Central, Salesforce"],
          ["Hours", "Business hours, Eastern"],
          ["Billing", "Monthly plan"],
        ]}
      />

      <OfferingSection title="What support covers" items={services} />

      {/* Plans: one comparison table instead of three cards */}
      <section className="py-section-sm border-t border-line" aria-labelledby="plans-title">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <h2 id="plans-title" className="text-display-sm text-ink">Plans</h2>
              <p className="text-body-lg text-muted mt-3">Pricing depends on users and systems. We quote after a short call.</p>
            </div>
            <Button href="/contact" variant="secondary">
              Ask for pricing
            </Button>
          </div>

          <div className="overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[720px] text-left border-collapse">
              <caption className="sr-only">Comparison of support plans</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="py-4 pr-6 w-[22%]">
                    <span className="sr-only">Feature</span>
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.name}
                      scope="col"
                      className={`py-4 px-4 align-bottom ${plan.name === "Professional" ? "bg-brand-50" : ""}`}
                    >
                      <span className="block font-display text-headline text-ink">{plan.name}</span>
                      <span className="block text-caption font-normal text-muted mt-1">{plan.note}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-body">
                {planRows.map((row) => (
                  <tr key={row.label} className="border-b border-line">
                    <th scope="row" className="py-4 pr-6 font-semibold text-ink align-top">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`py-4 px-4 text-ink-soft align-top ${i === 1 ? "bg-brand-50" : ""}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />

      <CTABanner
        title="Need someone to call when Business Central misbehaves?"
        subtitle="Tell us what you run and how many users. We'll suggest a plan."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
