import Link from "next/link";
import { MicrosoftLogo, SalesforceLogo } from "@/components/svg/PartnerLogos";
import SectionHeading from "@/components/ui/SectionHeading";
import { FadeInStagger, FadeInChild } from "@/components/ui/FadeIn";
import AgentIllustration from "@/components/svg/AgentIllustration";

/** Business Central — dashboard with financial charts, ledger grid, Microsoft logo */
function BCIllustration() {
  return (
    <svg viewBox="0 0 320 160" fill="none" className="w-full h-full">
      {/* Background grid (ledger feel) */}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <line key={`h-${i}`} x1="20" y1={25 + i * 24} x2="300" y2={25 + i * 24}
          stroke="var(--c-brand-500)" strokeWidth="0.5" opacity="0.05" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map(i => (
        <line key={`v-${i}`} x1={20 + i * 48} y1="20" x2={20 + i * 48} y2="150"
          stroke="var(--c-brand-500)" strokeWidth="0.5" opacity="0.04" />
      ))}

      {/* Mini dashboard card - Revenue */}
      <g>
        <rect x="24" y="22" width="128" height="64" rx="8" fill="var(--c-surface)" />
        <rect x="24" y="22" width="128" height="64" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        {/* Microsoft logo tiny */}
        <rect x="32" y="30" width="5" height="5" fill="var(--c-copper-500)" rx="0.5" />
        <rect x="38" y="30" width="5" height="5" fill="var(--c-brand-400)" rx="0.5" />
        <rect x="32" y="36" width="5" height="5" fill="var(--c-brand-600)" rx="0.5" />
        <rect x="38" y="36" width="5" height="5" fill="var(--c-mark)" rx="0.5" />
        <text x="50" y="38" fontSize="5.5" fontWeight="600" fill="var(--c-ink)" opacity="0.6">Revenue Overview</text>
        <text x="32" y="54" fontSize="14" fontWeight="700" fill="var(--c-ink)">$1.24M</text>
        <text x="90" y="54" fontSize="5" fontWeight="500" fill="var(--c-brand-300)">+18.2%</text>
        {/* Sparkline */}
        <path d="M32 72 Q42 68 55 70 T80 64 T105 62 T130 58 T142 55"
          stroke="url(#bc-spark)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Sparkline fill */}
        <path d="M32 72 Q42 68 55 70 T80 64 T105 62 T130 58 T142 55 V78 H32 Z"
          fill="url(#bc-spark)" opacity="0.06" />
      </g>

      {/* Mini dashboard card - Financials */}
      <g>
        <rect x="168" y="22" width="128" height="64" rx="8" fill="var(--c-surface)" />
        <rect x="168" y="22" width="128" height="64" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        <text x="178" y="37" fontSize="5.5" fontWeight="600" fill="var(--c-ink)" opacity="0.6">Supply Chain</text>
        {/* Horizontal bar chart */}
        <rect x="178" y="46" width="70" height="6" rx="3" fill="var(--c-brand-500)" opacity="0.7" />
        <text x="254" y="51" fontSize="4.5" fill="var(--c-muted)">Fulfilled</text>
        <rect x="178" y="56" width="52" height="6" rx="3" fill="var(--c-brand-300)" opacity="0.6" />
        <text x="236" y="61" fontSize="4.5" fill="var(--c-muted)">In Transit</text>
        <rect x="178" y="66" width="35" height="6" rx="3" fill="var(--c-mark)" opacity="0.5" />
        <text x="218" y="71" fontSize="4.5" fill="var(--c-muted)">Pending</text>
      </g>

      {/* Bottom metrics row */}
      <g>
        {/* KPI cards */}
        {[
          { x: 24, label: "Gross Margin", value: "42.3%", color: "var(--c-brand-500)" },
          { x: 98, label: "AP Aging", value: "28 days", color: "var(--c-brand-300)" },
          { x: 172, label: "Inventory", value: "$340K", color: "var(--c-brand-400)" },
          { x: 246, label: "Cash Flow", value: "+$89K", color: "var(--c-brand-600)" },
        ].map((kpi) => (
          <g key={kpi.label}>
            <rect x={kpi.x} y="96" width="64" height="44" rx="6" fill="var(--c-surface)" />
            <rect x={kpi.x} y="96" width="64" height="44" rx="6" stroke="var(--c-line)" strokeWidth="0.5" />
            <rect x={kpi.x + 8} y="103" width="3" height="3" rx="1.5" fill={kpi.color} />
            <text x={kpi.x + 15} y="106" fontSize="4.5" fill="var(--c-muted)">{kpi.label}</text>
            <text x={kpi.x + 8} y="126" fontSize="10" fontWeight="700" fill="var(--c-ink)">
              {kpi.value}
            </text>
          </g>
        ))}
      </g>

      <defs>
        <linearGradient id="bc-spark" x1="32" y1="72" x2="142" y2="55">
          <stop offset="0%" stopColor="var(--c-brand-500)" />
          <stop offset="100%" stopColor="var(--c-brand-300)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Salesforce — CRM pipeline view with deal cards and funnel */
function SFIllustration() {
  return (
    <svg viewBox="0 0 320 160" fill="none" className="w-full h-full">
      {/* Pipeline columns */}
      {["Lead", "Qualified", "Proposal", "Closed"].map((stage, i) => (
        <g key={stage}>
          {/* Column background */}
          <rect x={20 + i * 76} y="18" width="68" height="130" rx="6" fill="var(--c-copper-500)" opacity={0.02 + i * 0.01} />
          {/* Column header */}
          <rect x={20 + i * 76} y="18" width="68" height="22" rx="6" fill="var(--c-copper-500)" opacity="0.06" />
          <text x={54 + i * 76} y="33" fontSize="5" fontWeight="600" fill="var(--c-copper-500)"
            textAnchor="middle" opacity={0.4 + i * 0.1}>{stage}</text>
        </g>
      ))}

      {/* Deal cards in pipeline */}
      {[
        { x: 26, y: 48, w: 56, h: 28, name: "Acme Corp", amount: "$45K", avatar: "var(--c-copper-500)" },
        { x: 26, y: 82, w: 56, h: 28, name: "Nova Inc", amount: "$28K", avatar: "var(--c-brand-400)" },
        { x: 26, y: 116, w: 56, h: 18, name: "TechFlow", amount: "$15K", avatar: "var(--c-brand-600)" },
        { x: 102, y: 48, w: 56, h: 28, name: "GlobeTech", amount: "$92K", avatar: "var(--c-brand-500)" },
        { x: 102, y: 82, w: 56, h: 24, name: "DataPro", amount: "$67K", avatar: "var(--c-brand-300)" },
        { x: 178, y: 48, w: 56, h: 30, name: "Summit Ltd", amount: "$120K", avatar: "var(--c-copper-500)" },
        { x: 254, y: 48, w: 56, h: 34, name: "Pinnacle", amount: "$185K", avatar: "var(--c-brand-300)" },
        { x: 254, y: 88, w: 56, h: 28, name: "Vertex AI", amount: "$78K", avatar: "var(--c-brand-500)" },
      ].map((deal) => (
        <g key={deal.name}>
          <rect x={deal.x} y={deal.y} width={deal.w} height={deal.h} rx="5" fill="var(--c-surface)" />
          <rect x={deal.x} y={deal.y} width={deal.w} height={deal.h} rx="5" stroke="var(--c-line)" strokeWidth="0.4" />
          {/* Avatar circle */}
          <circle cx={deal.x + 10} cy={deal.y + 10} r="4" fill={deal.avatar} opacity="0.2" />
          <circle cx={deal.x + 10} cy={deal.y + 10} r="2" fill={deal.avatar} opacity="0.6" />
          {/* Name */}
          <text x={deal.x + 18} y={deal.y + 12} fontSize="4.5" fontWeight="600" fill="var(--c-ink)">{deal.name}</text>
          {/* Amount */}
          <text x={deal.x + 8} y={deal.y + 22} fontSize="5.5" fontWeight="700" fill="var(--c-copper-500)">{deal.amount}</text>
        </g>
      ))}

      {/* Salesforce cloud watermark */}
      <g opacity="0.04">
        <path d="M230 130c1-1.1 2.3-1.7 3.8-1.7 2 0 3.7 1 4.7 2.6.8-.4 1.7-.6 2.7-.6 3.4 0 5.3 2.8 5.3 5.5 0 3.1-2.5 5.5-5.6 5.5-.5 0-.9-.1-1.2-.1-.9 1.4-2.4 2.4-4.3 2.4-.8 0-1.6-.2-2.3-.6-.9 1.2-2.4 2.1-4.1 2.1-1.9 0-3.5-1-4.4-2.6-.4.1-.8.1-1.2.1-3.1 0-5.2-2.5-5.2-5.6 0-2.3 1.4-4.2 3.4-5.1-.1-.5-.2-1.1-.2-1.8 0-1.8 1.4-3.2 3.2-3.2 1.2 0 2.2.6 2.8 1.5.7-.6 1.6-1 2.6-1z"
          fill="var(--c-copper-500)" />
      </g>

      {/* Moving deal animation — DELETED (infinite loop) */}
    </svg>
  );
}

/** Custom Development — IDE with real code structure and terminal */
const services = [
  {
    title: "Business Central",
    mark: "bc" as const,
    description:
      "New implementations and rescues of stalled ones. Chart of accounts, posting groups, approvals, inventory and the reports your controller actually opens at month-end.",
    illustration: BCIllustration,
    href: "/services/business-central",
    span: "lg:col-span-7",
    wide: false,
  },
  {
    title: "Salesforce",
    mark: "sf" as const,
    description:
      "Pipelines with stages your team agrees on, clean account data, and automation that follows up so reps don't have to remember.",
    illustration: SFIllustration,
    href: "/services/salesforce",
    span: "lg:col-span-5",
    wide: false,
  },
  {
    title: "AI and agents",
    mark: null,
    description:
      "Copilot and the Sales Order and Payables agents in Business Central, Agentforce in Salesforce, and custom agents when the built-in ones don't fit. We start with one process, keep a person approving the output, and widen it once the numbers hold up.",
    illustration: AgentIllustration,
    href: "/services/ai",
    span: "lg:col-span-12",
    wide: true,
  },
];

const alsoLinks = [
  {
    title: "Custom development",
    description: "AL extensions and Apex when configuration runs out, written to AppSource rules even for private apps.",
    href: "/services/custom-development",
  },
  {
    title: "Integration",
    description: "Business Central to Salesforce, e-commerce, payroll, or the system nobody else will touch.",
    href: "/services/integration",
  },
  {
    title: "Support & managed services",
    description: "A named team that already knows your setup, for questions, fixes and Microsoft's twice-yearly updates.",
    href: "/services/support",
  },
];

export default function ServicesOverview() {
  return (
    <section className="mt-section py-section bg-wash border-y border-line" aria-labelledby="services-title">
      <div className="container-wide">
        <SectionHeading
          title={<span id="services-title">Three practices, one team.</span>}
          subtitle="Business Central, Salesforce, and the AI now built into both, handled by the same people so nothing falls between them."
        />

        <FadeInStagger className="grid gap-5 lg:grid-cols-12">
          {services.map((service, i) => {
            const Illustration = service.illustration;
            return (
              <FadeInChild key={service.title} index={i} className={service.span}>
                <Link
                  href={service.href}
                  className={`card-hover group flex h-full flex-col ${service.wide ? "lg:grid lg:grid-cols-12" : ""}`}
                >
                  <div
                    className={`relative overflow-hidden bg-canvas ${
                      service.wide
                        ? "h-[170px] sm:h-[210px] lg:h-auto lg:col-span-5 border-b lg:border-b-0 lg:border-r border-line"
                        : "h-[170px] sm:h-[220px] border-b border-line"
                    }`}
                    aria-hidden="true"
                  >
                    <Illustration />
                  </div>
                  <div className={`p-6 md:p-7 flex flex-col ${service.wide ? "lg:col-span-7 lg:justify-center lg:p-10" : "flex-1"}`}>
                    <div className="flex items-center gap-3 mb-3">
                      {service.mark === "bc" && <MicrosoftLogo size={22} />}
                      {service.mark === "sf" && <SalesforceLogo size={22} />}
                      <h3 className="text-headline text-ink">{service.title}</h3>
                    </div>
                    <p className="text-body text-ink-soft max-w-[52ch]">{service.description}</p>
                    <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-caption font-semibold text-brand-700 underline decoration-brand-300 decoration-2 underline-offset-4 group-hover:decoration-brand-700">
                      {service.title}: how we work
                      <span aria-hidden="true" className="transition-transform duration-fast ease-out group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </FadeInChild>
            );
          })}
        </FadeInStagger>

        <ul className="mt-10 grid gap-x-10 md:grid-cols-3 border-t border-ink">
          {alsoLinks.map((l) => (
            <li key={l.href} className="border-b border-line">
              <Link
                href={l.href}
                className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 min-h-[44px] hover:bg-canvas/70 active:bg-line/40 -mx-3 px-3 rounded-md transition-colors duration-fast"
              >
                <span>
                  <span className="block font-semibold text-ink">{l.title}</span>
                  <span className="block text-caption text-ink-soft mt-1">{l.description}</span>
                </span>
                <span aria-hidden="true" className="text-brand-700 transition-transform duration-fast ease-out group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
