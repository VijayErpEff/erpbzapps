"use client";

import CTABanner from "@/components/ui/CTABanner";
import FadeIn from "@/components/ui/FadeIn";

/** SMB DNA — growing buildings with upward trajectory */
function SMBVisual() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* Background grid */}
      {[0, 1, 2, 3, 4].map(i => (
        <line key={i} x1="20" y1={25 + i * 26} x2="260" y2={25 + i * 26} stroke="var(--c-brand-500)" strokeWidth="0.5" opacity="0.04" />
      ))}
      {/* Small building */}
      <g>
        <rect x="30" y="68" width="40" height="52" rx="4" fill="var(--c-brand-500)" opacity="0.06" />
        <rect x="30" y="68" width="40" height="52" rx="4" stroke="var(--c-brand-500)" strokeWidth="0.8" opacity="0.1" />
        <rect x="25" y="64" width="50" height="6" rx="2" fill="var(--c-brand-500)" opacity="0.05" />
        {/* Windows */}
        {[0, 1].map(r => [0, 1].map(c => (
          <rect key={`${r}-${c}`} x={38 + c * 14} y={76 + r * 18} width="8" height="8" rx="1.5" fill="var(--c-brand-500)" opacity={0.08 + r * 0.04} />
        )))}
        <rect x="44" y="104" width="12" height="16" rx="2" fill="var(--c-brand-500)" opacity="0.1" />
      </g>
      {/* Medium building */}
      <g>
        <rect x="85" y="42" width="50" height="78" rx="5" fill="var(--c-brand-300)" opacity="0.06" />
        <rect x="85" y="42" width="50" height="78" rx="5" stroke="var(--c-brand-300)" strokeWidth="0.8" opacity="0.1" />
        <rect x="80" y="38" width="60" height="6" rx="2" fill="var(--c-brand-300)" opacity="0.05" />
        {[0, 1, 2].map(r => [0, 1, 2].map(c => (
          <rect key={`m-${r}-${c}`} x={92 + c * 14} y={50 + r * 22} width="8" height="10" rx="1.5" fill="var(--c-brand-300)" opacity={0.06 + r * 0.02} />
        )))}
      </g>
      {/* Growth arrow path */}
      <path d="M155 100 Q175 85 195 75 Q215 65 235 40" stroke="url(#smb-wcu)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M230 37 L237 40 L233 48" stroke="var(--c-brand-300)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.5" />
      {/* Growth bars */}
      {[0, 1, 2, 3, 4].map(i => (
        <rect key={i} x={155 + i * 18} y={120 - (i + 1) * 10} width="10" height={(i + 1) * 10}
          rx="2" fill="url(#smb-wcu)" opacity={0.06 + i * 0.03} />
      ))}
      <defs>
        <linearGradient id="smb-wcu" x1="155" y1="100" x2="237" y2="40"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" /></linearGradient>
      </defs>
    </svg>
  );
}

/** Dual-Platform — MS and SF logos connected */
function DualVisual() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* MS logo group */}
      <g>
        <rect x="35" y="38" width="50" height="50" rx="10" fill="var(--c-wash)" />
        <rect x="47" y="50" width="10" height="10" fill="var(--c-copper-500)" rx="1.5" />
        <rect x="59" y="50" width="10" height="10" fill="var(--c-brand-400)" rx="1.5" />
        <rect x="47" y="62" width="10" height="10" fill="var(--c-brand-600)" rx="1.5" />
        <rect x="59" y="62" width="10" height="10" fill="var(--c-mark)" rx="1.5" />
        <text x="60" y="100" fontSize="5.5" fontWeight="600" fill="var(--c-ink)" textAnchor="middle" opacity="0.3">ERP</text>
      </g>
      {/* Connection bridge */}
      <line x1="95" y1="63" x2="175" y2="63" stroke="url(#dual-wcu)" strokeWidth="2" opacity="0.15" />
      <path d="M95 63 Q135 40 175 63" stroke="url(#dual-wcu)" strokeWidth="1.5" strokeDasharray="4 3" fill="none" opacity="0.1" />
      <path d="M95 63 Q135 86 175 63" stroke="url(#dual-wcu)" strokeWidth="1.5" strokeDasharray="4 3" fill="none" opacity="0.1" />
      {/* Center hub */}
      <circle cx="135" cy="63" r="8" fill="url(#dual-wcu)" opacity="0.12" />
      <circle cx="135" cy="63" r="4" fill="url(#dual-wcu)" opacity="0.25" />
      {/* SF cloud group */}
      <g>
        <rect x="185" y="38" width="50" height="50" rx="10" fill="var(--c-wash)" />
        <path d="M199 55c.8-.9 1.9-1.4 3.2-1.4 1.5 0 2.8.8 3.6 2 .7-.3 1.4-.5 2.2-.5 2.7 0 4.2 2.2 4.2 4.2 0 2.4-1.9 4.2-4.3 4.2-.4 0-.7 0-1-.1-.6 1-1.8 1.8-3.2 1.8-.6 0-1.2-.2-1.7-.4-.7 1-1.8 1.6-3 1.6-1.4 0-2.6-.8-3.3-1.9-.3 0-.6.1-.9.1-2.4 0-3.9-1.9-3.9-4.2 0-1.7 1-3.2 2.6-3.8-.1-.4-.2-.9-.2-1.4 0-1.4 1.1-2.5 2.5-2.5.9 0 1.7.4 2.1 1.1.6-.5 1.3-.9 2.1-.9z" fill="var(--c-copper-500)" />
        <text x="210" y="100" fontSize="5.5" fontWeight="600" fill="var(--c-ink)" textAnchor="middle" opacity="0.3">CRM</text>
      </g>
      <defs>
        <linearGradient id="dual-wcu" x1="95" y1="63" x2="175" y2="63"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-copper-500)" /></linearGradient>
      </defs>
    </svg>
  );
}

/** No Black Boxes — transparent document with full visibility */
function TransparentVisual() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* Open padlock */}
      <g>
        <path d="M90 52 L90 38 C90 24 105 14 120 14 C135 14 150 24 150 38 L150 42" stroke="var(--c-brand-500)" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.15" />
        <rect x="80" y="52" width="80" height="58" rx="8" fill="var(--c-brand-500)" opacity="0.04" />
        <rect x="80" y="52" width="80" height="58" rx="8" stroke="url(#trans-wcu)" strokeWidth="1.5" fill="none" opacity="0.1" />
        {/* Checkmark */}
        <path d="M105 78 L115 88 L140 63" stroke="var(--c-brand-300)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      {/* Document pages */}
      <g>
        <rect x="175" y="24" width="70" height="90" rx="6" fill="var(--c-surface)" />
        <rect x="175" y="24" width="70" height="90" rx="6" stroke="var(--c-line)" strokeWidth="0.5" />
        <rect x="175" y="24" width="70" height="16" rx="6" fill="var(--c-wash)" />
        <rect x="175" y="34" width="70" height="6" fill="var(--c-wash)" />
        <text x="210" y="35" fontSize="4.5" fontWeight="600" fill="var(--c-ink)" textAnchor="middle" opacity="0.4">Documentation</text>
        {/* Doc lines with checks */}
        {[0, 1, 2, 3].map(i => (
          <g key={i}>
            <rect x="183" y={48 + i * 14} width="4" height="4" rx="1" stroke="var(--c-brand-300)" strokeWidth="0.8" fill="none" opacity="0.3" />
            <path d={`M183.8 ${49.5 + i * 14} L185 ${51 + i * 14} L187 ${49 + i * 14}`}
              stroke="var(--c-brand-300)" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.4" />
            <rect x="192" y={48.5 + i * 14} width={35 - i * 5} height="3" rx="1.5" fill="var(--c-ink)" opacity="0.06" />
          </g>
        ))}
      </g>
      {/* Eye icon */}
      <g>
        <circle cx="45" cy="35" r="14" fill="var(--c-brand-300)" opacity="0.05" />
        <ellipse cx="45" cy="35" rx="8" ry="5" stroke="var(--c-brand-300)" strokeWidth="1.5" fill="none" opacity="0.2" />
        <circle cx="45" cy="35" r="2.5" fill="var(--c-brand-300)" opacity="0.25" />
        <text x="45" y="56" fontSize="4.5" fontWeight="500" fill="var(--c-brand-300)" textAnchor="middle" opacity="0.25">Full visibility</text>
      </g>
      <defs>
        <linearGradient id="trans-wcu" x1="80" y1="52" x2="160" y2="110"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" /></linearGradient>
      </defs>
    </svg>
  );
}

/** Agile — sprint board with moving cards */
function AgileVisual() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      <g>
        {/* Board frame */}
        <rect x="20" y="12" width="240" height="116" rx="8" fill="var(--c-surface)" />
        <rect x="20" y="12" width="240" height="116" rx="8" stroke="var(--c-line)" strokeWidth="0.5" />
        {/* Column dividers */}
        <line x1="100" y1="12" x2="100" y2="128" stroke="var(--c-line)" strokeWidth="0.5" />
        <line x1="180" y1="12" x2="180" y2="128" stroke="var(--c-line)" strokeWidth="0.5" />
        {/* Headers */}
        <text x="60" y="28" fontSize="5" fontWeight="600" fill="var(--c-brand-500)" textAnchor="middle" opacity="0.3">To Do</text>
        <text x="140" y="28" fontSize="5" fontWeight="600" fill="var(--c-brand-300)" textAnchor="middle" opacity="0.35">In Progress</text>
        <text x="220" y="28" fontSize="5" fontWeight="600" fill="var(--c-brand-300)" textAnchor="middle" opacity="0.45">Done</text>
      </g>
      {/* Task cards */}
      {[
        { x: 28, y: 38, w: 64, h: 20, c: "var(--c-brand-500)", o: 0.06 },
        { x: 28, y: 64, w: 64, h: 20, c: "var(--c-brand-500)", o: 0.04 },
        { x: 28, y: 90, w: 64, h: 16, c: "var(--c-brand-500)", o: 0.03 },
        { x: 108, y: 38, w: 64, h: 22, c: "var(--c-brand-300)", o: 0.08 },
        { x: 108, y: 66, w: 64, h: 18, c: "var(--c-brand-300)", o: 0.05 },
        { x: 188, y: 38, w: 64, h: 20, c: "var(--c-brand-300)", o: 0.07 },
        { x: 188, y: 64, w: 64, h: 20, c: "var(--c-brand-300)", o: 0.05 },
        { x: 188, y: 90, w: 64, h: 16, c: "var(--c-brand-300)", o: 0.04 },
      ].map((card, i) => (
        <g key={i}>
          <rect x={card.x} y={card.y} width={card.w} height={card.h} rx="4" fill={card.c} opacity={card.o} />
          <rect x={card.x + 6} y={card.y + 6} width={card.w * 0.5} height="3" rx="1.5" fill={card.c} opacity="0.12" />
          {card.x >= 188 && (
            <path d={`M${card.x + card.w - 12} ${card.y + card.h / 2 - 1} L${card.x + card.w - 10} ${card.y + card.h / 2 + 1} L${card.x + card.w - 7} ${card.y + card.h / 2 - 2}`}
              stroke="var(--c-brand-300)" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
          )}
        </g>
      ))}
      {/* Senior consultant badge */}
      <g>
        <circle cx="140" cy="110" r="8" fill="url(#agile-wcu)" opacity="0.08" />
        <circle cx="140" cy="108" r="3" fill="url(#agile-wcu)" opacity="0.15" />
        <path d="M136 113 Q140 111 144 113" stroke="url(#agile-wcu)" strokeWidth="1" fill="none" opacity="0.12" />
        <text x="140" y="126" fontSize="4" fontWeight="500" fill="var(--c-brand-300)" textAnchor="middle" opacity="0.25">Senior-led delivery</text>
      </g>
      <defs>
        <linearGradient id="agile-wcu" x1="0" y1="0" x2="280" y2="140"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" /></linearGradient>
      </defs>
    </svg>
  );
}

/** Partnership — two teams merging with outcome metrics */
function PartnerVisual() {
  return (
    <svg viewBox="0 0 280 140" fill="none" className="w-full h-full">
      {/* Your team */}
      <g>
        <rect x="25" y="30" width="80" height="60" rx="8" fill="var(--c-brand-500)" opacity="0.03" />
        <rect x="25" y="30" width="80" height="60" rx="8" stroke="var(--c-brand-500)" strokeWidth="0.8" opacity="0.06" />
        <text x="65" y="48" fontSize="5" fontWeight="600" fill="var(--c-brand-500)" textAnchor="middle" opacity="0.25">Your Team</text>
        {[0, 1, 2].map(i => (
          <g key={i}>
            <circle cx={42 + i * 18} cy="68" r="6" fill="var(--c-brand-500)" opacity="0.06" />
            <circle cx={42 + i * 18} cy="66" r="2.5" fill="var(--c-brand-500)" opacity="0.12" />
          </g>
        ))}
      </g>
      {/* Our team */}
      <g>
        <rect x="175" y="30" width="80" height="60" rx="8" fill="var(--c-brand-300)" opacity="0.03" />
        <rect x="175" y="30" width="80" height="60" rx="8" stroke="var(--c-brand-300)" strokeWidth="0.8" opacity="0.06" />
        <text x="215" y="48" fontSize="5" fontWeight="600" fill="var(--c-brand-300)" textAnchor="middle" opacity="0.25">Our Team</text>
        {[0, 1, 2].map(i => (
          <g key={i}>
            <circle cx={192 + i * 18} cy="68" r="6" fill="var(--c-brand-300)" opacity="0.06" />
            <circle cx={192 + i * 18} cy="66" r="2.5" fill="var(--c-brand-300)" opacity="0.12" />
          </g>
        ))}
      </g>
      {/* Connection arcs */}
      <path d="M105 60 Q140 35 175 60" stroke="url(#part-wcu)" strokeWidth="2" strokeDasharray="4 3" fill="none" opacity="0.1" />
      <path d="M105 60 Q140 85 175 60" stroke="url(#part-wcu)" strokeWidth="2" strokeDasharray="4 3" fill="none" opacity="0.1" />
      {/* Center merge */}
      <circle cx="140" cy="60" r="8" fill="url(#part-wcu)" opacity="0.1" />
      <circle cx="140" cy="60" r="4" fill="url(#part-wcu)" opacity="0.25" />
      {/* Outcome metrics */}
      {[
        { x: 65, label: "ROI", sub: "focused", c: "var(--c-brand-500)" },
        { x: 140, label: "LTV", sub: "driven", c: "var(--c-brand-300)" },
        { x: 215, label: "NPS", sub: "measured", c: "var(--c-brand-500)" },
      ].map((m) => (
        <g key={m.label}>
          <rect x={m.x - 22} y="100" width="44" height="22" rx="5" fill={m.c} opacity="0.04" />
          <text x={m.x} y="113" fontSize="7" fontWeight="700" fill={m.c} opacity="0.25" textAnchor="middle">{m.label}</text>
          <text x={m.x} y="120" fontSize="4" fill={m.c} opacity="0.15" textAnchor="middle">{m.sub}</text>
        </g>
      ))}
      <defs>
        <linearGradient id="part-wcu" x1="105" y1="60" x2="175" y2="60"><stop offset="0%" stopColor="var(--c-brand-500)" /><stop offset="100%" stopColor="var(--c-brand-300)" /></linearGradient>
      </defs>
    </svg>
  );
}

const points = [
  {
    title: "Sized for small and mid-size companies",
    description:
      "Scope and budget that match a 20 to 300 person business. We don't bring enterprise process overhead to a company that closes the books with three people.",
    visual: SMBVisual,
  },
  {
    title: "Both platforms, one team",
    description:
      "Business Central and Salesforce handled by the same people, so when the integration between them breaks, there's no back-and-forth between two vendors about whose side it is.",
    visual: DualVisual,
  },
  {
    title: "Everything written down",
    description:
      "Setup decisions, customizations and integrations are documented and handed over, and your team is trained on them. If you ever move to another provider, they can pick it up.",
    visual: TransparentVisual,
  },
  {
    title: "You talk to the people doing the work",
    description:
      "The consultant who scopes your project is the one who configures it. No hand-off to someone new after the contract is signed.",
    visual: AgileVisual,
  },
  {
    title: "Still here after go-live",
    description:
      "Support plans, update testing and small improvements, so the system keeps up with the business instead of being frozen at launch.",
    visual: PartnerVisual,
  },
];

export default function WhyChooseUsContent() {
  return (
    <>
      <section className="pt-8 pb-section-sm">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:items-end">
          <h1 className="lg:col-span-7 text-display text-ink max-w-[16ch]">
            Not the biggest firm. <span className="mark">A focused one.</span>
          </h1>
          <p className="lg:col-span-4 lg:col-start-9 text-body-lg text-muted">
            Five things that are true about working with us, and that we&apos;d want to know if we were hiring a
            consultant ourselves.
          </p>
        </div>
      </section>

      {/* Alternating rows: picture and text swap sides each time */}
      <section className="pb-section">
        <ol className="container-wide border-t border-ink">
          {points.map((item, index) => {
            const Visual = item.visual;
            const flip = index % 2 === 1;
            return (
              <li key={item.title} className="border-b border-line">
                <FadeIn className="grid gap-8 py-10 md:grid-cols-12 md:items-center">
                  <div
                    className={`md:col-span-6 h-[200px] md:h-[220px] rounded-lg bg-wash border border-line overflow-hidden ${
                      flip ? "md:order-2 md:col-start-7" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <Visual />
                  </div>
                  <div className={`md:col-span-5 ${flip ? "md:order-1" : "md:col-start-8"}`}>
                    <span className="font-display text-title text-brand-600 tabular" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-headline text-ink mt-2">{item.title}</h2>
                    <p className="text-body text-muted mt-3 max-w-[52ch]">{item.description}</p>
                  </div>
                </FadeIn>
              </li>
            );
          })}
        </ol>
      </section>

      <CTABanner
        title="See if we're the right fit."
        subtitle="A 30-minute call. If we're not the right team for it, we'll tell you who might be."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
