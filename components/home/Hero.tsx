import type { CSSProperties } from "react";
import Button from "@/components/ui/Button";

type Area = "BC" | "SF" | "AI";
type Entry = { area: Area; work: string; status: "done" | "pilot" };

/* Example data only: one week of a consulting engagement that spans both systems and their AI. */
const entries: Entry[] = [
  { area: "BC", work: "Posting groups rebuilt for the second entity", status: "done" },
  { area: "SF", work: "Opportunity stages agreed with the sales team", status: "done" },
  { area: "AI", work: "Sales Order Agent drafting quotes from the orders inbox", status: "pilot" },
  { area: "AI", work: "Agentforce answering order status from Business Central data", status: "pilot" },
];

const areaStyle: Record<Area, string> = {
  BC: "bg-brand-100 text-brand-800",
  SF: "bg-copper-100 text-copper-600",
  AI: "bg-ink text-canvas",
};

const checks = ["Agent permissions limited to its role", "A person approves every order it drafts", "Switch-off plan written down"];

function EngagementSheet() {
  return (
    <figure aria-labelledby="hero-sheet-caption">
      <div className="relative">
        {/* The previous week's sheet underneath, slightly askew */}
        <div
          className="absolute inset-0 translate-x-2 translate-y-2 md:translate-x-3 md:translate-y-3 rotate-[1.6deg] rounded-lg bg-brand-100 border border-brand-200"
          aria-hidden="true"
        />
        <div className="relative bg-surface border border-line rounded-lg shadow-sheet overflow-hidden">
          <div className="flex items-baseline justify-between gap-4 px-5 py-4 border-b border-line">
            <p className="text-caption font-semibold text-ink">Engagement sheet</p>
            <p className="text-micro text-muted tabular">Week 6 of 10</p>
          </div>

          <table className="w-full text-caption">
            <caption id="hero-sheet-caption" className="sr-only">
              Example week of a consulting engagement: Business Central and Salesforce work done, two AI agents in
              pilot, and the go-live checks for those agents.
            </caption>
            <thead>
              <tr className="text-left text-micro text-muted">
                <th scope="col" className="font-medium pl-4 sm:pl-5 pr-3 py-2 w-[3.5rem]">
                  Area
                </th>
                <th scope="col" className="font-medium py-2 pr-3">
                  Work
                </th>
                <th scope="col" className="font-medium pr-5 py-2 text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e, i) => (
                <tr key={e.work} className="post-in border-t border-line" style={{ "--i": i } as CSSProperties}>
                  <td className="pl-4 sm:pl-5 pr-3 py-3 align-top">
                    <span className={`inline-block rounded-sm px-1.5 py-0.5 text-micro font-semibold tabular ${areaStyle[e.area]}`}>
                      {e.area}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-ink-soft">{e.work}</td>
                  <td className="pr-5 py-3 text-right whitespace-nowrap align-top">
                    {e.status === "done" ? (
                      <span className="inline-flex items-center gap-1.5 text-success font-semibold">
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Done
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-copper-600 font-semibold">
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                          <circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                          <path d="M6 2.4a3.6 3.6 0 0 1 0 7.2z" fill="currentColor" />
                        </svg>
                        In pilot
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Go-live checks for the agents, closed off with the ledger's double rule */}
          <div className="post-in border-t-2 border-ink px-5 pt-4 pb-5 bg-wash/60" style={{ "--i": 4 } as CSSProperties}>
            <p className="text-micro font-semibold text-muted">Before the agents go live</p>
            <ul className="mt-2 space-y-1.5 text-caption">
              {checks.map((c) => (
                <li key={c} className="flex items-baseline gap-2 text-ink-soft">
                  <span className="text-success" aria-hidden="true">
                    ✓
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="flex items-baseline justify-between gap-4 mt-3">
              <span className="text-caption font-semibold text-ink">Ready for go-live</span>
              <span className="tabular font-display font-extrabold text-title text-ink double-rule pb-0.5">3 / 3</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-6 text-micro text-muted">Example engagement. Your systems, your priorities.</figcaption>
    </figure>
  );
}

/* Gentle wavy rules behind the hero. Each line is a long, low wave (amplitude
   a few px) with its own phase; colours cycle through the palette at low strength. */
const WAVE_COLORS = [
  "var(--c-brand-300)",
  "var(--c-line-strong)",
  "var(--c-copper-400)",
  "var(--c-brand-200)",
  "var(--c-mark)",
  "var(--c-line-strong)",
];

function wavePath(y: number, phase: number, amp: number) {
  const len = 360; // wavelength in px
  let d = `M${-len + phase} ${y} Q${-len * 0.75 + phase} ${y - amp} ${-len / 2 + phase} ${y}`;
  for (let x = -len / 2 + phase; x < 2600; x += len / 2) d += ` T${x + len / 2} ${y}`;
  return d;
}

/* Drawn in plain px (no viewBox) so spacing and wave shape stay the same at every
   screen size; the SVG just clips to the hero. Lines run the full height. */
function HeroWaves() {
  const GAP = 64;
  const lines = Array.from({ length: 30 }, (_, i) => i);
  return (
    <svg
      className="absolute inset-0 h-full w-full pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_6rem,black_calc(100%-4rem),transparent)]"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {lines.map((i) => (
        <path
          key={i}
          d={wavePath(40 + i * GAP, (i * 83) % 360, 4 + (i % 3))}
          stroke={WAVE_COLORS[i % WAVE_COLORS.length]}
          strokeOpacity={i % WAVE_COLORS.length === 4 ? 0.85 : 0.45}
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative pt-24 md:pt-36 pb-section-sm lg:pb-0 overflow-x-clip">
      {/* Ledger lines, loosened into slow waves and tinted from the palette */}
      <HeroWaves />

      <div className="container-wide relative grid gap-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-14 items-start">
        <div className="lg:col-span-7 lg:pt-6">
          <h1 className="text-display-xl text-ink max-w-[15ch]">
            Business Central, Salesforce, and <span className="mark mark-animate">the AI inside them.</span>
          </h1>

          <p className="text-body-lg text-ink-soft mt-6 md:mt-7 max-w-[54ch]">
            We&apos;re consultants for small and mid-size companies running Microsoft Dynamics 365 Business Central
            and Salesforce. We set both up properly, fix the ones that drifted, and put their AI to work on real
            processes<span className="hidden sm:inline">
              : Copilot and agents in Business Central, Agentforce in Salesforce, and custom agents built on your own
              data</span>.
          </p>

          <div className="mt-8 md:mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href="/contact" size="lg">
              Book a working session
            </Button>
            <Button href="/services" variant="ghost">
              What we do
            </Button>
          </div>
        </div>

        {/* The sheet: on phones it follows the buttons on a tinted diagonal panel and runs off the
            right edge; on large screens it spans both rows and leans out past the grid. */}
        <div className="relative z-10 -mr-5 sm:mr-0 pt-8 pb-2 lg:p-0 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:mr-[-4vw] xl:mr-[-6vw]">
          <div
            className="lg:hidden absolute -left-5 right-0 top-0 bottom-10 -skew-y-3 origin-top-left bg-brand-700"
            aria-hidden="true"
          />
          <div className="relative pl-3 sm:pl-0">
            <EngagementSheet />
          </div>
        </div>

        <dl className="lg:col-span-7 lg:row-start-2 max-w-xl border-t border-ink text-caption lg:-mt-2">
          {[
            ["Business Central", "Implementations, rescues, upgrades and month-end reporting"],
            ["Salesforce", "Sales and Service Cloud set up around how your team sells"],
            ["AI and agents", "Copilot, Business Central agents, Agentforce and custom agents, with people in the loop"],
          ].map(([term, desc]) => (
            <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3 border-b border-line">
              <dt className="font-semibold text-ink">{term}</dt>
              <dd className="text-ink-soft">{desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
