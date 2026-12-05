"use client";

import Link from "next/link";
import { MicrosoftLogo, SalesforceLogo } from "@/components/svg/PartnerLogos";
import AgentIllustration from "@/components/svg/AgentIllustration";
import CTABanner from "@/components/ui/CTABanner";
import { FadeInStagger, FadeInChild } from "@/components/ui/FadeIn";

/** Mini ERP dashboard illustration */
function ERPVisual() {
  return (
    <svg viewBox="0 0 280 130" fill="none" className="w-full h-full">
      {/* Dashboard cards */}
      <g>
        <rect x="20" y="12" width="110" height="50" rx="6" fill="var(--c-surface)" />
        <rect x="20" y="12" width="110" height="50" rx="6" stroke="var(--c-line)" strokeWidth="0.5" />
        <rect x="28" y="20" width="5" height="5" fill="var(--c-copper-500)" rx="0.5" />
        <rect x="34" y="20" width="5" height="5" fill="var(--c-brand-400)" rx="0.5" />
        <rect x="28" y="26" width="5" height="5" fill="var(--c-brand-600)" rx="0.5" />
        <rect x="34" y="26" width="5" height="5" fill="var(--c-mark)" rx="0.5" />
        <text x="46" y="28" fontSize="5" fontWeight="600" fill="var(--c-ink)" opacity="0.5">Revenue</text>
        <text x="28" y="46" fontSize="12" fontWeight="700" fill="var(--c-ink)">$1.2M</text>
        <text x="78" y="46" fontSize="5" fill="var(--c-brand-300)">+18%</text>
        <path d="M28 54 Q45 48 65 50 T100 44 T122 40" stroke="url(#erp-s)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>
      <g>
        <rect x="145" y="12" width="110" height="50" rx="6" fill="var(--c-surface)" />
        <rect x="145" y="12" width="110" height="50" rx="6" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="155" y="28" fontSize="5" fontWeight="600" fill="var(--c-ink)" opacity="0.5">Supply Chain</text>
        {[0, 1, 2].map(i => (
          <rect key={i} x="155" y={35 + i * 8} width={70 - i * 18} height="4" rx="2" fill="var(--c-brand-500)" opacity={0.3 - i * 0.08} />
        ))}
      </g>
      {/* Bottom KPI row */}
      {[
        { x: 20, label: "Margin", val: "42%", c: "var(--c-brand-500)" },
        { x: 90, label: "AP", val: "28d", c: "var(--c-brand-300)" },
        { x: 160, label: "Inventory", val: "$340K", c: "var(--c-brand-400)" },
        { x: 230, label: "Cash", val: "+$89K", c: "var(--c-brand-600)" },
      ].map((k) => (
        <g key={k.label}>
          <rect x={k.x} y="72" width="55" height="38" rx="5" fill="var(--c-surface)" />
          <rect x={k.x} y="72" width="55" height="38" rx="5" stroke="var(--c-line)" strokeWidth="0.5" />
          <circle cx={k.x + 10} cy={82} r="2" fill={k.c} opacity="0.3" />
          <text x={k.x + 16} y="84" fontSize="4" fill="var(--c-muted)">{k.label}</text>
          <text x={k.x + 10} y="100" fontSize="8" fontWeight="700" fill="var(--c-ink)">{k.val}</text>
        </g>
      ))}
      <defs>
        <linearGradient id="erp-s" x1="28" y1="54" x2="122" y2="40"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" /></linearGradient>
      </defs>
    </svg>
  );
}

/** CRM pipeline illustration */
function CRMVisual() {
  return (
    <svg viewBox="0 0 280 130" fill="none" className="w-full h-full">
      {["Lead", "Qualified", "Proposal", "Won"].map((s, i) => (
        <g key={s}>
          <rect x={15 + i * 67} y="10" width="58" height="110" rx="6" fill="var(--c-copper-500)" opacity={0.02 + i * 0.01} />
          <rect x={15 + i * 67} y="10" width="58" height="20" rx="6" fill="var(--c-copper-500)" opacity="0.06" />
          <text x={44 + i * 67} y="24" fontSize="5" fontWeight="600" fill="var(--c-copper-500)" textAnchor="middle" opacity={0.3 + i * 0.1}>{s}</text>
        </g>
      ))}
      {/* Deal cards */}
      {[
        { x: 21, y: 38, name: "Acme", amt: "$45K", c: "var(--c-copper-500)" },
        { x: 21, y: 68, name: "Nova", amt: "$28K", c: "var(--c-brand-400)" },
        { x: 88, y: 38, name: "Globe", amt: "$92K", c: "var(--c-brand-500)" },
        { x: 88, y: 68, name: "Data", amt: "$67K", c: "var(--c-brand-300)" },
        { x: 155, y: 38, name: "Summit", amt: "$120K", c: "var(--c-copper-500)" },
        { x: 222, y: 38, name: "Pinnacle", amt: "$185K", c: "var(--c-brand-300)" },
        { x: 222, y: 68, name: "Vertex", amt: "$78K", c: "var(--c-brand-500)" },
      ].map((d) => (
        <g key={d.name}>
          <rect x={d.x} y={d.y} width="46" height="24" rx="4" fill="var(--c-surface)" />
          <rect x={d.x} y={d.y} width="46" height="24" rx="4" stroke="var(--c-line)" strokeWidth="0.4" />
          <circle cx={d.x + 8} cy={d.y + 9} r="3" fill={d.c} opacity="0.15" />
          <text x={d.x + 14} y={d.y + 11} fontSize="4" fontWeight="600" fill="var(--c-ink)">{d.name}</text>
          <text x={d.x + 6} y={d.y + 20} fontSize="5" fontWeight="700" fill="var(--c-copper-500)">{d.amt}</text>
        </g>
      ))}
    </svg>
  );
}

/** Code editor illustration */
function CodeVisual() {
  return (
    <svg viewBox="0 0 280 130" fill="none" className="w-full h-full">
      <g>
        <rect x="20" y="10" width="180" height="110" rx="8" fill="var(--c-surface)" />
        <rect x="20" y="10" width="180" height="110" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <rect x="20" y="10" width="180" height="18" rx="8" fill="var(--c-canvas)" />
        <rect x="20" y="22" width="180" height="6" fill="var(--c-canvas)" />
        <circle cx="32" cy="19" r="2.5" fill="var(--c-line-strong)" />
        <circle cx="40" cy="19" r="2.5" fill="var(--c-line-strong)" />
        <circle cx="48" cy="19" r="2.5" fill="var(--c-line-strong)" />
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <text key={i} x="28" y={40 + i * 12} fontSize="4" fill="var(--c-line-strong)" fontFamily="monospace" textAnchor="end">{i + 1}</text>
        ))}
        <text x="34" y="40" fontSize="4.5" fontFamily="monospace" fill="var(--c-copper-400)" opacity="0.6">import</text>
        <rect x="58" y="36" width="50" height="5" rx="1" fill="var(--c-brand-300)" opacity="0.15" />
        <text x="34" y="52" fontSize="4.5" fontFamily="monospace" fill="var(--c-copper-400)" opacity="0.6">export</text>
        <rect x="58" y="48" width="70" height="5" rx="1" fill="var(--c-brand-500)" opacity="0.12" />
        <rect x="40" y="60" width="40" height="5" rx="1" fill="var(--c-danger)" opacity="0.1" />
        <rect x="40" y="72" width="55" height="5" rx="1" fill="var(--c-brand-300)" opacity="0.12" />
        <rect x="40" y="84" width="35" height="5" rx="1" fill="var(--c-brand-500)" opacity="0.1" />
        <rect x="34" y="96" width="20" height="5" rx="1" fill="var(--c-ink)" opacity="0.08" />
        <rect x="60" y="94" width="1.5" height="7" rx="0.5" fill="var(--c-brand-500)" opacity={1} />
      </g>
      {/* Terminal */}
      <g>
        <rect x="210" y="10" width="55" height="110" rx="8" fill="var(--c-ink)" />
        <text x="218" y="26" fontSize="4" fontWeight="600" fill="var(--c-surface)" fontFamily="monospace" opacity="0.3">Terminal</text>
        <text x="216" y="42" fontSize="3.5" fill="var(--c-brand-300)" fontFamily="monospace" opacity="0.5">$ npm run dev</text>
        <text x="216" y="54" fontSize="3" fill="var(--c-brand-300)" fontFamily="monospace" opacity="0.4">
          ✓ Ready
        </text>
        {[0, 1, 2].map(i => (
          <rect key={i} x="216" y={64 + i * 10} width={30 - i * 6} height="3" rx="1.5" fill="var(--c-brand-300)" opacity={0.12 - i * 0.03} />
        ))}
      </g>
    </svg>
  );
}

/** Integration network illustration */
function IntegrationVisual() {
  return (
    <svg viewBox="0 0 280 130" fill="none" className="w-full h-full">
      {/* Center hub */}
      <circle cx="140" cy="65" r="16" fill="url(#int-s)" opacity="0.12" />
      <circle cx="140" cy="65" r="8" fill="url(#int-s)" opacity="0.25" />
      <circle cx="140" cy="65" r="4" fill="var(--c-surface)" />
      {/* Outer nodes */}
      {[
        { cx: 45, cy: 35, label: "ERP", c: "var(--c-brand-500)" },
        { cx: 235, cy: 35, label: "CRM", c: "var(--c-copper-500)" },
        { cx: 45, cy: 95, label: "E-com", c: "var(--c-brand-300)" },
        { cx: 235, cy: 95, label: "HR", c: "var(--c-mark)" },
        { cx: 140, cy: 15, label: "API", c: "var(--c-brand-400)" },
        { cx: 140, cy: 115, label: "Data", c: "var(--c-copper-500)" },
      ].map((n) => (
        <g key={n.label}>
          <circle cx={n.cx} cy={n.cy} r="10" fill={n.c} opacity="0.08" />
          <circle cx={n.cx} cy={n.cy} r="5" fill={n.c} opacity="0.2" />
          <text x={n.cx} y={n.cy + 18} fontSize="4.5" fontWeight="500" fill={n.c} textAnchor="middle" opacity="0.35">{n.label}</text>
          <line x1={n.cx} y1={n.cy} x2="140" y2="65" stroke={n.c} strokeWidth="1" strokeDasharray="3 3" opacity="0.1" />
        </g>
      ))}
      <defs>
        <linearGradient id="int-s" x1="124" y1="49" x2="156" y2="81"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" /></linearGradient>
      </defs>
    </svg>
  );
}

/** Support shield illustration */
function SupportVisual() {
  return (
    <svg viewBox="0 0 280 130" fill="none" className="w-full h-full">
      {/* Health cards */}
      {[
        { x: 20, y: 15, label: "Open tickets", val: "3", c: "var(--c-brand-300)" },
        { x: 115, y: 15, label: "Health check", val: "Mon", c: "var(--c-brand-500)" },
        { x: 20, y: 72, label: "BC update", val: "Tested", c: "var(--c-brand-600)" },
        { x: 115, y: 72, label: "Job queue", val: "OK", c: "var(--c-copper-500)" },
      ].map((c) => (
        <g key={c.label}>
          <rect x={c.x} y={c.y} width="80" height="46" rx="6" fill="var(--c-surface)" />
          <rect x={c.x} y={c.y} width="80" height="46" rx="6" stroke="var(--c-line)" strokeWidth="0.5" />
          <circle cx={c.x + 12} cy={c.y + 14} r="3" fill={c.c} opacity="0.2" />
          <text x={c.x + 20} y={c.y + 16} fontSize="4.5" fill="var(--c-muted)">{c.label}</text>
          <text x={c.x + 12} y={c.y + 36} fontSize="11" fontWeight="700" fill="var(--c-ink)">
            {c.val}
          </text>
        </g>
      ))}
      {/* Activity panel */}
      <g>
        <rect x="210" y="15" width="50" height="103" rx="6" fill="var(--c-surface)" />
        <rect x="210" y="15" width="50" height="103" rx="6" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="235" y="30" fontSize="4.5" fontWeight="600" fill="var(--c-ink)" textAnchor="middle" opacity="0.4">Activity</text>
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <rect key={i} x={218 + i * 4} y={105 - (Math.sin(i * 0.8) * 18 + 25)}
            width="2.5" height={Math.sin(i * 0.8) * 18 + 25} rx="1.25" fill="url(#sup-s)" opacity={0.12 + i * 0.02} />
        ))}
      </g>
      <defs>
        <linearGradient id="sup-s" x1="218" y1="40" x2="250" y2="105"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" /></linearGradient>
      </defs>
    </svg>
  );
}

const platforms = [
  {
    title: "Business Central",
    full: "Microsoft Dynamics 365 Business Central",
    mark: MicrosoftLogo,
    description:
      "Implementation, migration from QuickBooks, Sage or older Dynamics versions, and customization in AL. Finance, inventory, purchasing, sales and jobs set up around how you post today.",
    visual: ERPVisual,
    href: "/services/business-central",
  },
  {
    title: "Salesforce",
    full: "Sales Cloud and Service Cloud",
    mark: SalesforceLogo,
    description:
      "Pipeline stages that match how your team sells, clean account and contact data, reports people trust, and a connection back to the ERP so orders and invoices line up.",
    visual: CRMVisual,
    href: "/services/salesforce",
  },
];

const supporting = [
  {
    title: "Integration",
    description: "Connect Business Central and Salesforce to each other and to e-commerce, payroll and other systems, with logging you can audit.",
    href: "/services/integration",
    visual: IntegrationVisual,
  },
  {
    title: "Custom development",
    description: "AL extensions, web apps and reports for the processes standard software doesn't cover.",
    href: "/services/custom-development",
    visual: CodeVisual,
  },
  {
    title: "Support & managed services",
    description: "A named team for questions, fixes, Business Central update testing and small improvements, on a monthly plan.",
    href: "/services/support",
    visual: SupportVisual,
  },
];

export default function ServicesContent() {
  return (
    <>
      <section className="pt-8 pb-section-sm">
        <div className="container-wide">
          <h1 className="text-display text-ink max-w-[18ch]">
            Two platforms, the AI inside them, one team.
          </h1>
          <p className="text-body-lg text-muted mt-5 max-w-[58ch]">
            Most of our work is Business Central and Salesforce: setting them up, connecting them, keeping them
            running, and putting their AI agents to work. Every phase is scoped and priced before it starts.
          </p>
        </div>
      </section>

      {/* The two platforms, full width */}
      <section className="pb-section-sm">
        <FadeInStagger className="container-wide grid gap-5 lg:grid-cols-2">
          {platforms.map((p, i) => {
            const Visual = p.visual;
            const Mark = p.mark;
            return (
              <FadeInChild key={p.href} index={i}>
                <Link href={p.href} className="card-hover group grid h-full grid-rows-[auto_1fr]">
                  <div className="relative h-[200px] bg-wash border-b border-line overflow-hidden" aria-hidden="true">
                    <Visual />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col">
                    <div className="flex items-center gap-3">
                      <Mark size={28} />
                      <p className="text-caption text-muted">{p.full}</p>
                    </div>
                    <h2 className="text-display-sm text-ink mt-4 group-hover:text-brand-700 transition-colors duration-fast">
                      {p.title}
                    </h2>
                    <p className="text-body text-muted mt-3 max-w-[52ch]">{p.description}</p>
                    <span className="mt-auto pt-6 text-body font-semibold text-brand-700 inline-flex items-center gap-1.5">
                      {p.title} services
                      <span aria-hidden="true" className="transition-transform duration-fast ease-out group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </FadeInChild>
            );
          })}
        </FadeInStagger>

        {/* AI across both platforms: one wide card under the pair */}
        <div className="container-wide mt-5">
          <Link href="/services/ai" className="card-hover group grid lg:grid-cols-12">
            <div className="lg:col-span-5 h-[200px] lg:h-auto bg-wash border-b lg:border-b-0 lg:border-r border-line" aria-hidden="true">
              <AgentIllustration />
            </div>
            <div className="lg:col-span-7 p-6 md:p-10 flex flex-col">
              <p className="text-caption text-muted">Copilot, Business Central agents, Agentforce</p>
              <h2 className="text-display-sm text-ink mt-4 group-hover:text-brand-700 transition-colors duration-fast">
                AI and agents
              </h2>
              <p className="text-body text-muted mt-3 max-w-[58ch]">
                Agents that draft orders from email, prepare vendor invoices and answer reps from your own records,
                set up with tight permissions and a person approving the output until it has proved itself.
              </p>
              <span className="mt-auto pt-6 text-body font-semibold text-brand-700 inline-flex items-center gap-1.5">
                AI services
                <span aria-hidden="true" className="transition-transform duration-fast ease-out group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Supporting services: ruled rows */}
      <section className="pb-section">
        <div className="container-wide">
          <h2 className="text-headline text-ink mb-6">Around the platforms</h2>
          <ul className="border-t border-ink">
            {supporting.map((s) => {
              const Visual = s.visual;
              return (
                <li key={s.href} className="border-b border-line">
                  <Link
                    href={s.href}
                    className="group grid gap-4 py-6 md:grid-cols-[1fr_2fr_9rem] md:items-center hover:bg-surface transition-colors duration-fast"
                  >
                    <h3 className="text-title text-ink group-hover:text-brand-700">{s.title}</h3>
                    <p className="text-body text-muted max-w-[60ch]">{s.description}</p>
                    <div className="hidden md:block h-16 rounded-md bg-wash border border-line overflow-hidden" aria-hidden="true">
                      <Visual />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTABanner
        title="Not sure where to start?"
        subtitle="Tell us what's breaking. We'll say which of these it needs, and which it doesn't."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
