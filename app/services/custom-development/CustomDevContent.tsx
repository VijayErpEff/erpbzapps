"use client";

import CTABanner from "@/components/ui/CTABanner";
import {
  ServiceHero,
  OfferingSection,
  BenefitsBand,
  FaqSection,
  type Offering,
  type Faq,
} from "../ServiceLayout";

/* ------------------------------------------------------------------ */
/*  Illustrations                                                      */
/* ------------------------------------------------------------------ */

function DiscoverySVG() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* Whiteboard */}
      <rect
        x="60" y="18" width="160" height="100" rx="6"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      {/* Whiteboard stand */}
      <line
        x1="140" y1="118" x2="140" y2="132"
        stroke="var(--c-line-strong)" strokeWidth="1.5"
      />
      <line
        x1="110" y1="132" x2="170" y2="132"
        stroke="var(--c-line-strong)" strokeWidth="1.5" strokeLinecap="round"
      />
      {/* Sticky notes on whiteboard */}
      {[
        { x: 76, y: 32, fill: "var(--c-brand-500)" },
        { x: 110, y: 32, fill: "var(--c-brand-300)" },
        { x: 144, y: 32, fill: "var(--c-brand-500)" },
        { x: 178, y: 32, fill: "var(--c-brand-300)" },
        { x: 76, y: 66, fill: "var(--c-brand-300)" },
        { x: 110, y: 66, fill: "var(--c-brand-500)" },
        { x: 144, y: 66, fill: "var(--c-brand-300)" },
      ].map((note, i) => (
        <rect
          key={i} x={note.x} y={note.y} width="28" height="24" rx="3"
          fill={note.fill} fillOpacity={0.12} stroke={note.fill} strokeWidth="0.75"
        />
      ))}
      {/* Lines on sticky notes */}
      {[76, 110, 144, 178].map((x, i) => (
        <line
          key={`line-${i}`}
          x1={x + 5} y1={40} x2={x + 23} y2={40}
          stroke="var(--c-muted)" strokeWidth="0.75" strokeLinecap="round"
        />
      ))}
      {/* People silhouettes */}
      {[
        { cx: 44 },
        { cx: 236 },
      ].map((p, i) => (
        <g key={`person-${i}`}>
          <circle cx={p.cx} cy={74} r="8" fill="var(--c-line-strong)" />
          <path d={`M${p.cx - 12},100 Q${p.cx - 12},86 ${p.cx},86 Q${p.cx + 12},86 ${p.cx + 12},100`}
            fill="var(--c-line-strong)" />
        </g>
      ))}
      {/* Connecting arrows */}
      <path
        d="M92 96 L128 96" stroke="var(--c-brand-500)" strokeWidth="1" strokeLinecap="round"
        markerEnd="url(#arrowBlue)"
      />
      <path
        d="M152 96 L188 96" stroke="var(--c-brand-300)" strokeWidth="1" strokeLinecap="round"
      />
      <defs>
        <marker id="arrowBlue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="none" stroke="var(--c-brand-500)" strokeWidth="1" />
        </marker>
      </defs>
    </svg>
  );
}

function WebAppSVG() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* Browser chrome */}
      <rect
        x="40" y="12" width="200" height="120" rx="8"
        stroke="var(--c-line-strong)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      {/* Title bar */}
      <rect
        x="40" y="12" width="200" height="22" rx="8"
        fill="var(--c-wash)"
      />
      <rect x="40" y="26" width="200" height="8" fill="var(--c-wash)" />
      {/* Traffic lights */}
      {[{ cx: 52, fill: "var(--c-line-strong)" }, { cx: 63, fill: "var(--c-line-strong)" }, { cx: 74, fill: "var(--c-line-strong)" }].map((dot, i) => (
        <circle key={i} cx={dot.cx} cy="23" r="3" fill={dot.fill} />
      ))}
      {/* URL bar */}
      <rect x="88" y="18" width="100" height="10" rx="5" fill="var(--c-line)" />
      {/* Sidebar nav */}
      <rect x="44" y="40" width="44" height="88" rx="4" fill="var(--c-wash)" />
      {/* Sidebar items */}
      {[48, 58, 68, 78].map((y, i) => (
        <rect key={`nav-${i}`} x="50" y={y} width="32" height="4" rx="2"
          fill={i === 0 ? "var(--c-brand-500)" : "var(--c-line-strong)"}
        />
      ))}
      {/* Main content area - responsive grid blocks */}
      {[
        { x: 96, y: 42, w: 60, h: 38 },
        { x: 164, y: 42, w: 68, h: 38 },
        { x: 96, y: 86, w: 136, h: 14 },
        { x: 96, y: 106, w: 88, h: 14 },
        { x: 192, y: 106, w: 40, h: 14 },
      ].map((block, i) => (
        <rect key={`block-${i}`}
          x={block.x} y={block.y} width={block.w} height={block.h} rx="4"
          fill={i < 2 ? "var(--c-brand-500)" : "var(--c-brand-300)"} fillOpacity={i < 2 ? 0.08 : 0.06}
          stroke={i < 2 ? "var(--c-brand-500)" : "var(--c-brand-300)"} strokeWidth="0.75"
        />
      ))}
      {/* Content lines in blocks */}
      {[
        { x: 104, y: 52, w: 44 },
        { x: 104, y: 60, w: 36 },
        { x: 172, y: 52, w: 52 },
        { x: 172, y: 60, w: 40 },
      ].map((line, i) => (
        <rect key={`cline-${i}`}
          x={line.x} y={line.y} width={line.w} height="3" rx="1.5" fill="var(--c-muted)" fillOpacity={0.3}
        />
      ))}
      {/* Cursor */}
      <path d="M180 72 L180 84 L185 80 L190 82" stroke="var(--c-brand-500)" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function MobileAppSVG() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* Phone frame 1 (main) */}
      <rect
        x="100" y="8" width="80" height="128" rx="14"
        stroke="var(--c-ink)" strokeWidth="2" fill="var(--c-surface)"
      />
      {/* Notch */}
      <rect x="124" y="12" width="32" height="6" rx="3" fill="var(--c-ink)" />
      {/* Screen content */}
      <rect x="108" y="24" width="64" height="28" rx="6" fill="var(--c-brand-500)" fillOpacity={0.1} />
      {/* Profile circle in hero area */}
      <circle cx="122" cy="34" r="6" fill="var(--c-brand-500)" fillOpacity={0.2} />
      {/* Text lines next to profile */}
      <rect x="132" y="30" width="32" height="3" rx="1.5" fill="var(--c-ink)" fillOpacity={0.2} />
      <rect x="132" y="37" width="24" height="3" rx="1.5" fill="var(--c-muted)" fillOpacity={0.3} />
      {/* Card rows */}
      {[58, 78, 98].map((y, i) => (
        <g key={`card-${i}`}>
          <rect x="108" y={y} width="64" height="16" rx="4"
            fill={i % 2 === 0 ? "var(--c-wash)" : "white"}
            stroke="var(--c-line)" strokeWidth="0.5" />
          <rect x="113" y={y + 4} width="8" height="8" rx="2"
            fill={i === 0 ? "var(--c-brand-500)" : i === 1 ? "var(--c-brand-300)" : "var(--c-brand-500)"} fillOpacity={0.15} />
          <rect x="125" y={y + 5} width="28" height="2.5" rx="1.25" fill="var(--c-muted)" fillOpacity={0.25} />
          <rect x="125" y={y + 9.5} width="20" height="2" rx="1" fill="var(--c-muted)" fillOpacity={0.15} />
        </g>
      ))}
      {/* Bottom nav bar */}
      <rect x="108" y="118" width="64" height="12" rx="0" fill="var(--c-wash)" />
      {[120, 134, 148, 162].map((cx, i) => (
        <circle key={`navdot-${i}`} cx={cx} cy="124" r="2.5"
          fill={i === 0 ? "var(--c-brand-500)" : "var(--c-line-strong)"}
        />
      ))}

      {/* Phone frame 2 (behind, left) */}
      <rect
        x="50" y="22" width="56" height="100" rx="10"
        stroke="var(--c-line-strong)" strokeWidth="1.5" fill="var(--c-surface)" opacity="0.5"
      />
      <rect x="56" y="36" width="44" height="20" rx="4" fill="var(--c-brand-300)" fillOpacity={0.06} opacity="0.5" />

      {/* Phone frame 3 (behind, right) */}
      <rect
        x="174" y="22" width="56" height="100" rx="10"
        stroke="var(--c-line-strong)" strokeWidth="1.5" fill="var(--c-surface)" opacity="0.5"
      />
      <rect x="180" y="36" width="44" height="20" rx="4" fill="var(--c-brand-500)" fillOpacity={0.06} opacity="0.5" />
    </svg>
  );
}

function ApiSVG() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* Left endpoint box */}
      <rect x="20" y="30" width="72" height="80" rx="8"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      <text x="56" y="50" textAnchor="middle" fill="var(--c-brand-500)" fontSize="8" fontWeight="600">
        CLIENT
      </text>
      {/* Request lines */}
      {[60, 68, 76, 84].map((y, i) => (
        <rect key={`req-${i}`} x="30" y={y} width={40 - i * 6} height="3" rx="1.5"
          fill="var(--c-brand-500)" fillOpacity={0.12}
        />
      ))}

      {/* Center API box */}
      <rect x="110" y="20" width="60" height="100" rx="10"
        stroke="var(--c-brand-300)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      <text x="140" y="42" textAnchor="middle" fill="var(--c-brand-300)" fontSize="8" fontWeight="600">
        API
      </text>
      {/* Endpoint list */}
      {["GET", "POST", "PUT"].map((method, i) => (
        <g key={method}>
          <rect x="116" y={54 + i * 18} width="22" height="10" rx="3"
            fill={i === 0 ? "var(--c-success)" : i === 1 ? "var(--c-brand-500)" : "var(--c-warning)"} fillOpacity={0.15} />
          <text x="127" y={61 + i * 18} textAnchor="middle"
            fill={i === 0 ? "var(--c-success)" : i === 1 ? "var(--c-brand-500)" : "var(--c-warning)"} fontSize="5.5" fontWeight="600">
            {method}
          </text>
          <rect x="142" y={57 + i * 18} width="22" height="3" rx="1.5"
            fill="var(--c-muted)" fillOpacity={0.2} />
        </g>
      ))}

      {/* Right endpoint box */}
      <rect x="188" y="30" width="72" height="80" rx="8"
        stroke="var(--c-brand-500)" strokeWidth="1.5" fill="var(--c-surface)"
      />
      <text x="224" y="50" textAnchor="middle" fill="var(--c-brand-500)" fontSize="8" fontWeight="600">
        SERVER
      </text>
      {/* Database icon */}
      <ellipse cx="224" cy="72" rx="16" ry="6" stroke="var(--c-line-strong)" strokeWidth="1" />
      <path d="M208 72 V88 Q208 94 224 94 Q240 94 240 88 V72"
        stroke="var(--c-line-strong)" strokeWidth="1" fill="none"
      />
      <ellipse cx="224" cy="80" rx="16" ry="4" stroke="var(--c-line-strong)" strokeWidth="0.5" fill="none" />

      {/* Request arrow (left to center) */}
      <path d="M92 55 L110 55" stroke="var(--c-brand-500)" strokeWidth="1.5" strokeLinecap="round"
        markerEnd="url(#arrowBrand)"
      />
      {/* Response arrow (center to left) */}
      <path d="M110 70 L92 70" stroke="var(--c-brand-300)" strokeWidth="1" strokeDasharray="3 2" />
      {/* Arrow center to right */}
      <path d="M170 55 L188 55" stroke="var(--c-brand-500)" strokeWidth="1.5" strokeLinecap="round"
        markerEnd="url(#arrowBrand)"
      />
      {/* Response right to center */}
      <path d="M188 70 L170 70" stroke="var(--c-brand-300)" strokeWidth="1" strokeDasharray="3 2" />
      {/* JSON badges */}
      <g>
        <rect x="93" y="44" width="16" height="8" rx="2" fill="var(--c-brand-500)" fillOpacity={0.08} />
        <text x="101" y="50" textAnchor="middle" fill="var(--c-brand-500)" fontSize="4.5" fontWeight="500">REQ</text>
      </g>
      <g>
        <rect x="93" y="73" width="16" height="8" rx="2" fill="var(--c-brand-300)" fillOpacity={0.08} />
        <text x="101" y="79" textAnchor="middle" fill="var(--c-brand-300)" fontSize="4.5" fontWeight="500">RES</text>
      </g>
      <defs>
        <marker id="arrowBrand" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="none" stroke="var(--c-brand-500)" strokeWidth="1" />
        </marker>
      </defs>
    </svg>
  );
}

function MaintenanceSVG() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* Git branch line */}
      <path d="M40 70 L100 70" stroke="var(--c-line-strong)" strokeWidth="2" />
      <path d="M100 70 L140 70" stroke="var(--c-brand-500)" strokeWidth="2" />
      <path d="M140 70 L200 70" stroke="var(--c-brand-500)" strokeWidth="2" />
      <path d="M200 70 L250 70" stroke="var(--c-brand-300)" strokeWidth="2" />
      {/* Feature branch */}
      <path
        d="M100 70 Q110 40 140 38 Q170 36 180 50 Q185 58 200 70"
        stroke="var(--c-brand-300)" strokeWidth="1.5" fill="none" strokeDasharray="4 3"
      />
      {/* Commit dots */}
      {[
        { cx: 60, color: "var(--c-line-strong)" },
        { cx: 100, color: "var(--c-brand-500)" },
        { cx: 140, color: "var(--c-brand-500)" },
        { cx: 200, color: "var(--c-brand-500)" },
        { cx: 240, color: "var(--c-brand-300)" },
      ].map((dot, i) => (
        <circle key={`dot-${i}`} cx={dot.cx} cy="70" r="5"
          fill={dot.color} stroke="white" strokeWidth="2"
        />
      ))}
      {/* Feature branch dots */}
      {[
        { cx: 130, cy: 42 },
        { cx: 160, cy: 38 },
      ].map((dot, i) => (
        <circle key={`feat-${i}`} cx={dot.cx} cy={dot.cy} r="4"
          fill="var(--c-brand-300)" stroke="white" strokeWidth="1.5"
        />
      ))}
      {/* Version tags */}
      {[
        { x: 50, y: 86, label: "v1.0" },
        { x: 130, y: 86, label: "v1.1" },
        { x: 230, y: 86, label: "v2.0" },
      ].map((tag) => (
        <g key={tag.label}>
          <rect x={tag.x} y={tag.y} width="30" height="14" rx="4"
            fill="var(--c-brand-500)" fillOpacity={0.08} stroke="var(--c-brand-500)" strokeWidth="0.5" />
          <text x={tag.x + 15} y={tag.y + 10} textAnchor="middle"
            fill="var(--c-brand-500)" fontSize="6" fontWeight="500">{tag.label}</text>
        </g>
      ))}
      {/* CI/CD Pipeline arrows */}
      <path d="M200 56 L200 44 L230 44 L230 56"
        stroke="var(--c-brand-300)" strokeWidth="1" fill="none" strokeLinecap="round"
      />
      {/* Deploy icon */}
      <g>
        <rect x="204" y="28" width="22" height="14" rx="3" fill="var(--c-brand-300)" fillOpacity={0.1}
          stroke="var(--c-brand-300)" strokeWidth="0.75" />
        <text x="215" y="37" textAnchor="middle" fill="var(--c-brand-300)" fontSize="5" fontWeight="600">
          CD
        </text>
      </g>
      {/* Checkmarks */}
      {[100, 140, 200].map((cx, i) => (
        <path key={`check-${i}`}
          d={`M${cx - 3} 108 L${cx} 112 L${cx + 5} 104`}
          stroke="var(--c-success)" strokeWidth="1.5" strokeLinecap="round" fill="none"
        />
      ))}
      {/* Test labels */}
      {[100, 140, 200].map((cx, i) => (
        <text key={`test-${i}`} x={cx} y="124" textAnchor="middle"
          fill="var(--c-muted)" fontSize="5" fontWeight="400">
          {i === 0 ? "test" : i === 1 ? "build" : "deploy"}
        </text>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Advantage SVG Illustrations (dark theme)                           */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const offerings: Offering[] = [
  {
    title: "Discovery and a written spec",
    description:
      "Workshops with the people who do the work, a walkthrough of the spreadsheets and workarounds in use today, and a written specification with screens and a price before any code is written.",
    Illustration: DiscoverySVG,
  },
  {
    title: "Web applications",
    description:
      "Portals, internal tools and dashboards built with React and Next.js, hosted on Azure or AWS, signed in with your Microsoft 365 accounts.",
    Illustration: WebAppSVG,
  },
  {
    title: "Mobile apps",
    description: "Cross-platform iOS and Android apps for field staff: inspections, deliveries, time entry, photos.",
    Illustration: MobileAppSVG,
  },
  {
    title: "APIs and connectors",
    description:
      "Documented APIs that let your custom app read and write Business Central and Salesforce data with the same permissions your users have.",
    Illustration: ApiSVG,
  },
  {
    title: "Maintenance",
    description: "Fixes, dependency updates and new features on a monthly plan, so the app doesn't rot after launch.",
    Illustration: MaintenanceSVG,
  },
];

const advantages = [
  {
    title: "Fits your process",
    body: "Screens and steps designed around the way your team works, not a template you have to work around.",
  },
  {
    title: "Mainstream technology",
    body: "React, Next.js, Node.js, .NET, AL. Any competent developer can pick it up later; you're not locked in to us.",
  },
  {
    title: "Talks to your ERP and CRM",
    body: "Built on Business Central and Salesforce APIs from the start, not bolted on at the end.",
  },
  {
    title: "Working software every two weeks",
    body: "You see and use real builds throughout, so there are no surprises at launch.",
  },
];

const faqs: Faq[] = [
  {
    q: "What kinds of applications do you build?",
    a: "Customer and vendor portals, workflow tools, reporting dashboards, mobile apps for field staff, Business Central extensions in AL, and integrations between existing systems.",
  },
  {
    q: "What technology do you use?",
    a: "React, Next.js, Node.js and .NET on Azure or AWS for web and mobile, and AL for Business Central extensions. We pick per project and explain why.",
  },
  {
    q: "How do you make sure it does what we need?",
    a: "A written spec before we start, then a working build every two weeks that your team uses and comments on.",
  },
];

export default function CustomDevContent() {
  return (
    <>
      <ServiceHero
        title={
          <>
            When the standard software <span className="mark">stops short</span>.
          </>
        }
        intro="Some processes don't fit any package: a customer portal, a field app, a pricing tool your sales team keeps in a spreadsheet. We build those, connected to Business Central and Salesforce."
        facts={[
          ["Starts with", "A written spec and price"],
          ["Builds", "Web, mobile, AL extensions"],
          ["Hosting", "Azure or AWS"],
        ]}
      />

      <OfferingSection title="What we build" items={offerings} />

      <BenefitsBand title="Why build instead of buy" intro="When custom is the right call, this is what you get." items={advantages} />

      <FaqSection faqs={faqs} />

      <CTABanner
        title="Running part of the business in a spreadsheet?"
        subtitle="Show it to us. We'll tell you whether it needs custom software or just better setup."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
