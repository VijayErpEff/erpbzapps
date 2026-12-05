export default function AgentIllustration() {
  /* An agent reads a customer email and drafts a quote; a person approves it. */
  return (
    <svg viewBox="0 0 320 160" fill="none" className="w-full h-full">
      {/* Incoming email */}
      <rect x="18" y="30" width="112" height="78" rx="6" fill="var(--c-surface)" stroke="var(--c-line)" />
      <rect x="28" y="40" width="44" height="5" rx="2" fill="var(--c-ink-soft)" opacity="0.7" />
      <rect x="28" y="50" width="70" height="4" rx="2" fill="var(--c-line-strong)" />
      <rect x="28" y="64" width="90" height="4" rx="2" fill="var(--c-line-strong)" />
      <rect x="28" y="72" width="80" height="4" rx="2" fill="var(--c-line-strong)" />
      <rect x="26" y="81" width="58" height="8" rx="2" fill="var(--c-mark)" />
      <rect x="28" y="83" width="54" height="4" rx="2" fill="var(--c-ink)" opacity="0.55" />
      <rect x="28" y="94" width="60" height="4" rx="2" fill="var(--c-line-strong)" />

      {/* Agent step */}
      <path d="M130 69h42" stroke="var(--c-brand-500)" strokeWidth="1.5" strokeDasharray="3 3" />
      <rect x="135" y="60" width="30" height="18" rx="3" fill="var(--c-ink)" />
      <text x="150" y="72" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--c-canvas)" fontFamily="var(--font-text), sans-serif">
        Agent
      </text>
      <path d="M172 69l-5-3.5v7z" fill="var(--c-brand-500)" />

      {/* Drafted quote */}
      <rect x="172" y="18" width="130" height="124" rx="6" fill="var(--c-surface)" stroke="var(--c-line)" />
      <rect x="182" y="28" width="52" height="6" rx="2" fill="var(--c-ink)" opacity="0.8" />
      <rect x="252" y="27" width="40" height="9" rx="2" fill="var(--c-copper-100)" />
      <rect x="257" y="30" width="30" height="3" rx="1.5" fill="var(--c-copper-500)" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <line x1="182" x2="292" y1={48 + i * 16} y2={48 + i * 16} stroke="var(--c-line)" />
          <rect x="182" y={53 + i * 16} width={[54, 40, 48][i]} height="4" rx="2" fill="var(--c-line-strong)" />
          <rect x={272 - [0, 4, 2][i]} y={53 + i * 16} width={20 + [0, 4, 2][i]} height="4" rx="2" fill="var(--c-ink-soft)" opacity="0.6" />
        </g>
      ))}
      <line x1="182" x2="292" y1="96" y2="96" stroke="var(--c-ink)" strokeWidth="1.2" />
      <rect x="182" y="102" width="30" height="4" rx="2" fill="var(--c-ink)" opacity="0.7" />
      <rect x="262" y="101" width="30" height="5" rx="2" fill="var(--c-ink)" opacity="0.85" />
      <line x1="262" x2="292" y1="109" y2="109" stroke="var(--c-ink)" />
      <line x1="262" x2="292" y1="111.5" y2="111.5" stroke="var(--c-ink)" />

      {/* Person approves */}
      <rect x="182" y="120" width="54" height="14" rx="3" fill="var(--c-brand-600)" />
      <path d="M190 127l2.5 2.5 5-5.5" stroke="var(--c-canvas)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="202" y="125.5" width="26" height="3" rx="1.5" fill="var(--c-canvas)" />
    </svg>
  );
}
