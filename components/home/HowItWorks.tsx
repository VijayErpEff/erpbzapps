import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

/** Discovery — light dashboard with deep text: assessment ring, stakeholder coverage, scope metrics */
function DiscoverVisual() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* ── Assessment score ring ── */}
      <g>
        <rect x="16" y="14" width="80" height="80" rx="8" fill="var(--c-surface)" />
        <rect x="16" y="14" width="80" height="80" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="56" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)" textAnchor="middle">Business Readiness</text>
        <circle cx="56" cy="58" r="22" stroke="var(--c-line)" strokeWidth="3" fill="none" opacity="0.3" />
        <circle cx="56" cy="58" r="22" stroke="var(--c-brand-500)" strokeWidth="3.5"
          fill="none" opacity="0.5" strokeLinecap="round"
          strokeDasharray={`${Math.round(2 * Math.PI * 22 * 0.82)} ${Math.round(2 * Math.PI * 22 * 0.18)}`}
          transform="rotate(-90 56 58)"
          strokeDashoffset="0" />
        <text x="56" y="57" fontSize="11" fontWeight="800" fill="var(--c-ink)" textAnchor="middle">
          82%
        </text>
        <text x="56" y="67" fontSize="3.5" fill="var(--c-muted)" textAnchor="middle">assessed</text>
      </g>

      {/* ── Stakeholders interviewed ── */}
      <g>
        <rect x="104" y="14" width="80" height="42" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="14" width="80" height="42" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="114" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)">Stakeholders</text>
        <text x="114" y="46" fontSize="16" fontWeight="800" fill="var(--c-ink)">
          8/10
        </text>
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={158 + i * 5} cy="38" r="2" fill={i < 4 ? "var(--c-brand-500)" : "var(--c-line)"} opacity={i < 4 ? 0.3 : 0.4} />
        ))}
      </g>

      {/* ── Scope areas card ── */}
      <g>
        <rect x="192" y="14" width="72" height="42" rx="8" fill="var(--c-surface)" />
        <rect x="192" y="14" width="72" height="42" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="202" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)">Scope Areas</text>
        <text x="202" y="48" fontSize="18" fontWeight="800" fill="var(--c-ink)">
          12
        </text>
        <text x="226" y="48" fontSize="5" fill="var(--c-brand-300)" opacity="0.7">mapped</text>
      </g>

      {/* ── Requirements progress ── */}
      <g>
        <rect x="104" y="64" width="160" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="64" width="160" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="114" y="77" fontSize="4" fontWeight="600" fill="var(--c-muted)">Requirements Gathered</text>
        <rect x="114" y="82" width="140" height="5" rx="2.5" fill="var(--c-line)" opacity="0.3" />
        <rect x="114" y="82" width="95" height="5" rx="2.5" fill="url(#disc-prog)" opacity="0.4" />
        <text x="215" y="87" fontSize="4" fontWeight="700" fill="var(--c-brand-500)" opacity="0.6">68%</text>
      </g>

      {/* ── Pain points card ── */}
      <g>
        <rect x="16" y="102" width="80" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="16" y="102" width="80" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="26" y="114" fontSize="3.5" fontWeight="600" fill="var(--c-muted)">Pain Points</text>
        {["High", "Med", "Low"].map((lvl, i) => (
          <g key={lvl}>
            <circle cx={28 + i * 22} cy="124" r="2.5" fill={i === 0 ? "var(--c-danger)" : i === 1 ? "var(--c-warning)" : "var(--c-brand-300)"} opacity="0.4" />
            <text x={28 + i * 22} y="130" fontSize="2.8" fill="var(--c-muted)" textAnchor="middle">{lvl}</text>
          </g>
        ))}
      </g>

      {/* ── Timeline card ── */}
      <g>
        <rect x="104" y="102" width="58" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="102" width="58" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="133" y="118" fontSize="12" fontWeight="800" fill="var(--c-ink)" textAnchor="middle">2 wk</text>
        <text x="133" y="128" fontSize="3.5" fill="var(--c-muted)" textAnchor="middle">Discovery</text>
      </g>

      {/* ── Systems audit ── */}
      <g>
        <rect x="170" y="102" width="94" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="170" y="102" width="94" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="180" y="114" fontSize="3.5" fontWeight="600" fill="var(--c-muted)">Systems Audited</text>
        {["ERP", "CRM", "Mail", "Pay"].map((sys, i) => (
          <g key={sys}>
            <circle cx={186 + i * 18} cy="124" r="2.5" fill="var(--c-brand-300)" opacity={0.3 + i * 0.06} />
            <text x={186 + i * 18} y="130" fontSize="2.5" fill="var(--c-muted)" textAnchor="middle">{sys}</text>
          </g>
        ))}
      </g>

      <defs>
        <linearGradient id="disc-prog" x1="114" y1="84" x2="209" y2="84">
          <stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Implement — light build progress command center with deep text */
function ImplementVisual() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* ── Build progress ring ── */}
      <g>
        <rect x="16" y="14" width="80" height="80" rx="8" fill="var(--c-surface)" />
        <rect x="16" y="14" width="80" height="80" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="56" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)" textAnchor="middle">Build Progress</text>
        <circle cx="56" cy="58" r="22" stroke="var(--c-line)" strokeWidth="3" fill="none" opacity="0.3" />
        <circle cx="56" cy="58" r="22" stroke="url(#impl-ring)" strokeWidth="3.5"
          fill="none" opacity="0.5" strokeLinecap="round"
          strokeDasharray={`${Math.round(2 * Math.PI * 22 * 0.75)} ${Math.round(2 * Math.PI * 22 * 0.25)}`}
          transform="rotate(-90 56 58)"
          strokeDashoffset="0" />
        <text x="56" y="57" fontSize="11" fontWeight="800" fill="var(--c-ink)" textAnchor="middle">
          75%
        </text>
        <text x="56" y="67" fontSize="3.5" fill="var(--c-muted)" textAnchor="middle">complete</text>
      </g>

      {/* ── Modules deployed ── */}
      <g>
        <rect x="104" y="14" width="80" height="42" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="14" width="80" height="42" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="114" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)">Modules Live</text>
        <text x="114" y="46" fontSize="16" fontWeight="800" fill="var(--c-ink)">
          6/8
        </text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle key={i} cx={157 + (i % 4) * 5} cy={i < 4 ? 34 : 42} r="1.5"
            fill={i < 6 ? "var(--c-brand-300)" : "var(--c-line)"} opacity={i < 6 ? 0.5 : 0.4} />
        ))}
      </g>

      {/* ── Sprint velocity ── */}
      <g>
        <rect x="192" y="14" width="72" height="42" rx="8" fill="var(--c-surface)" />
        <rect x="192" y="14" width="72" height="42" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="202" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)">Sprint Velocity</text>
        {[12, 18, 15, 22, 20, 26].map((h, i) => (
          <rect key={i} x={202 + i * 9} y={52 - h} width="5" height={h} rx="1.5"
            fill="url(#impl-ring)" opacity={0.15 + i * 0.04} />
        ))}
      </g>

      {/* ── Data migration ── */}
      <g>
        <rect x="104" y="64" width="160" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="64" width="160" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="114" y="77" fontSize="4" fontWeight="600" fill="var(--c-muted)">Data Migration</text>
        <rect x="114" y="82" width="140" height="5" rx="2.5" fill="var(--c-line)" opacity="0.3" />
        <rect x="114" y="82" width="105" height="5" rx="2.5" fill="url(#impl-prog)" opacity="0.4" />
        <text x="225" y="87" fontSize="4" fontWeight="700" fill="var(--c-brand-300)" opacity="0.6">75%</text>
        <circle cx="116" cy="90" r="1.5" fill="var(--c-brand-300)" opacity="0.35" />
        <text x="120" y="92" fontSize="3" fill="var(--c-muted)">Migrated</text>
        <circle cx="150" cy="90" r="1.5" fill="var(--c-line)" opacity="0.5" />
        <text x="154" y="92" fontSize="3" fill="var(--c-muted)">Remaining</text>
      </g>

      {/* ── Pipeline stages ── */}
      <g>
        <rect x="16" y="102" width="80" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="16" y="102" width="80" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="26" y="114" fontSize="3.5" fontWeight="600" fill="var(--c-muted)">Deploy Pipeline</text>
        {["Build", "Test", "Stage", "Live"].map((stage, i) => (
          <g key={stage}>
            <circle cx={28 + i * 16} cy="124" r="2.5" fill={i < 3 ? "var(--c-brand-300)" : "var(--c-line-strong)"} opacity={i < 3 ? 0.5 : 0.3} />
            <text x={28 + i * 16} y="130" fontSize="2.5" fill="var(--c-muted)" textAnchor="middle">{stage}</text>
          </g>
        ))}
      </g>

      {/* ── On-time badge ── */}
      <g>
        <rect x="104" y="102" width="58" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="102" width="58" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="133" y="116" fontSize="6" fontWeight="800" fill="var(--c-brand-300)" textAnchor="middle" opacity="0.6">Phase 2</text>
        <text x="133" y="128" fontSize="3.5" fill="var(--c-muted)" textAnchor="middle">In sandbox</text>
      </g>

      {/* ── Config tasks ── */}
      <g>
        <rect x="170" y="102" width="94" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="170" y="102" width="94" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="180" y="114" fontSize="3.5" fontWeight="600" fill="var(--c-muted)">Config Tasks</text>
        {[38, 30, 22, 16].map((w, i) => (
          <rect key={i} x="180" y={118 + i * 3} width={w} height="2" rx="1"
            fill={i < 3 ? "var(--c-brand-500)" : "var(--c-line)"} opacity={i < 3 ? 0.2 + i * 0.06 : 0.2} />
        ))}
      </g>

      <defs>
        <linearGradient id="impl-ring" x1="34" y1="36" x2="78" y2="80">
          <stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" />
        </linearGradient>
        <linearGradient id="impl-prog" x1="114" y1="84" x2="219" y2="84">
          <stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Support — light monitoring command center with deep text */
function SupportVisual() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* ── Uptime ring gauge ── */}
      <g>
        <rect x="16" y="14" width="80" height="80" rx="8" fill="var(--c-surface)" />
        <rect x="16" y="14" width="80" height="80" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="56" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)" textAnchor="middle">Close checklist</text>
        <circle cx="56" cy="58" r="22" stroke="var(--c-line)" strokeWidth="3" fill="none" opacity="0.3" />
        <circle cx="56" cy="58" r="22" stroke="var(--c-brand-300)" strokeWidth="3.5"
          fill="none" opacity="0.5" strokeLinecap="round"
          strokeDasharray={`${Math.round(2 * Math.PI * 22 * 0.9)} ${Math.round(2 * Math.PI * 22 * 0.1)}`}
          transform="rotate(-90 56 58)"
          strokeDashoffset="0" />
        <text x="56" y="57" fontSize="10" fontWeight="800" fill="var(--c-ink)" textAnchor="middle">
          18/20
        </text>
        <text x="56" y="67" fontSize="3.5" fill="var(--c-muted)" textAnchor="middle">tasks done</text>
      </g>

      {/* ── Response time card ── */}
      <g>
        <rect x="104" y="14" width="80" height="42" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="14" width="80" height="42" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="114" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)">Open tickets</text>
        <text x="114" y="44" fontSize="14" fontWeight="800" fill="var(--c-ink)">
          3
        </text>
        <path d="M165 34 L170 28 L175 30 L180 24" stroke="var(--c-brand-300)" strokeWidth="1.2" fill="none" opacity="0.4" strokeLinecap="round" />
        <circle cx="180" cy="24" r="1.5" fill="var(--c-brand-300)" opacity="0.45" />
      </g>

      {/* ── Update check card ── */}
      <g>
        <rect x="192" y="14" width="72" height="42" rx="8" fill="var(--c-surface)" />
        <rect x="192" y="14" width="72" height="42" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="202" y="28" fontSize="4" fontWeight="600" fill="var(--c-muted)">Update tested</text>
        <text x="202" y="45" fontSize="11" fontWeight="800" fill="var(--c-ink)">BC 27.2</text>
        <path d="M249 39.5l3 3 6-6.5" fill="none" stroke="var(--c-success)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* ── Ticket resolution bar ── */}
      <g>
        <rect x="104" y="64" width="160" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="64" width="160" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="114" y="77" fontSize="4" fontWeight="600" fill="var(--c-muted)">Ticket Resolution</text>
        <rect x="114" y="82" width="100" height="5" rx="2.5" fill="var(--c-brand-300)" opacity="0.25" />
        <rect x="214" y="82" width="22" height="5" rx="2.5" fill="var(--c-brand-500)" opacity="0.2" />
        <rect x="236" y="82" width="8" height="5" rx="2.5" fill="var(--c-mark)" opacity="0.2" />
        <circle cx="116" cy="90" r="1.5" fill="var(--c-brand-300)" opacity="0.35" />
        <text x="120" y="92" fontSize="3" fill="var(--c-muted)">Resolved</text>
        <circle cx="148" cy="90" r="1.5" fill="var(--c-brand-500)" opacity="0.3" />
        <text x="152" y="92" fontSize="3" fill="var(--c-muted)">In Progress</text>
        <circle cx="186" cy="90" r="1.5" fill="var(--c-mark)" opacity="0.3" />
        <text x="190" y="92" fontSize="3" fill="var(--c-muted)">New</text>
      </g>

      {/* ── Health status grid ── */}
      <g>
        <rect x="16" y="102" width="80" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="16" y="102" width="80" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="26" y="114" fontSize="3.5" fontWeight="600" fill="var(--c-muted)">Health Status</text>
        {["API", "DB", "Auth", "Jobs", "Cache", "CDN"].map((svc, i) => (
          <g key={svc}>
            <circle cx={28 + (i % 3) * 22} cy={122} r="2" fill="var(--c-brand-300)" opacity="0.45" />
            <text x={28 + (i % 3) * 22} y={127} fontSize="2.5" fill="var(--c-muted)" textAnchor="middle">{svc}</text>
          </g>
        ))}
      </g>

      {/* ── 24/7 badge ── */}
      <g>
        <rect x="104" y="102" width="58" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="104" y="102" width="58" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="133" y="118" fontSize="14" fontWeight="800" fill="var(--c-ink)" textAnchor="middle">Wave 2</text>
        <text x="133" y="128" fontSize="3.5" fill="var(--c-muted)" textAnchor="middle">Release plan</text>
      </g>

      {/* ── Activity sparkline ── */}
      <g>
        <rect x="170" y="102" width="94" height="30" rx="8" fill="var(--c-surface)" />
        <rect x="170" y="102" width="94" height="30" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="180" y="114" fontSize="3.5" fontWeight="600" fill="var(--c-muted)">Weekly Activity</text>
        <path d="M180 126 L190 120 L200 124 L210 118 L220 122 L230 116 L240 119 L250 114"
          stroke="url(#supp-spark)" strokeWidth="1.2" fill="none" opacity="0.4" strokeLinecap="round" />
        <circle cx="250" cy="114" r="1.5" fill="var(--c-brand-300)" opacity="0.5" />
      </g>

      <defs>
        <linearGradient id="supp-spark" x1="180" y1="126" x2="250" y2="114">
          <stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const steps = [
  {
    number: "1",
    title: "Discover",
    duration: "Ends with a written scope and quote",
    description:
      "We sit with the people who invoice, ship and sell, and map how money and orders actually move today, including which steps are worth handing to an AI agent. You get a written scope with fixed phases before anything is configured.",
    visual: DiscoverVisual,
  },
  {
    number: "2",
    title: "Build and migrate",
    duration: "Ends with go-live on reconciled balances",
    description:
      "Configuration, data migration and any custom work in a sandbox you can click through every week. Opening balances are reconciled with your accountant before go-live.",
    visual: ImplementVisual,
  },
  {
    number: "3",
    title: "Run",
    duration: "Ongoing, with the same team",
    description:
      "Training for each role, a first month-end close together, then support from the same people who built it, including testing Microsoft's twice-yearly updates and the AI features that arrive with them.",
    visual: SupportVisual,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-section" aria-labelledby="process-title">
      <div className="container-wide">
        <SectionHeading
          title={<span id="process-title">How a project runs</span>}
          subtitle="Three phases, each ending with something you can check and sign off on."
        />

        <ol className="space-y-6 md:space-y-0">
          {steps.map((step, index) => {
            const Visual = step.visual;
            const flip = index % 2 === 1;
            return (
              <FadeIn
                as="li"
                key={step.number}
                className={`grid gap-6 md:grid-cols-12 md:items-center md:py-10 ${index > 0 ? "md:border-t md:border-line" : ""}`}
              >
                <div
                  className={`relative h-[150px] md:h-[240px] rounded-lg border border-line bg-wash overflow-hidden md:col-span-6 ${
                    flip ? "md:order-2 md:col-start-7" : ""
                  }`}
                  aria-hidden="true"
                >
                  <Visual />
                </div>
                <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="font-display font-extrabold text-display-sm text-brand-600 tabular leading-none" aria-hidden="true">
                      {step.number}
                    </span>
                    <h3 className="text-headline text-ink">
                      <span className="sr-only">Step {step.number}: </span>
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-micro text-muted mb-3">{step.duration}</p>
                  <p className="text-body text-ink-soft max-w-[48ch]">{step.description}</p>
                </div>
              </FadeIn>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
