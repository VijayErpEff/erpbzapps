import Button from "@/components/ui/Button";
import MediaStage from "@/components/ui/MediaStage";
import { SyncScene } from "@/components/home/Scenes";
import { CONTACT_PHONE, CONTACT_PHONE_E164, CTA_LABEL } from "@/lib/constants";
import { VIDEOS } from "@/lib/videos";

/** Curved clip shapes in objectBoundingBox units, so they scale with any frame. */
export function ShapeDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="clip-wave-left" clipPathUnits="objectBoundingBox">
          <path d="M0.14,0 H1 V1 H0.05 C0.15,0.82 0.01,0.66 0.08,0.48 C0.15,0.3 0.03,0.16 0.14,0 Z" />
        </clipPath>
        <clipPath id="clip-wave-bottom" clipPathUnits="objectBoundingBox">
          <path d="M0,0 H1 V0.9 C0.82,1 0.66,0.84 0.48,0.92 C0.3,1 0.14,0.88 0,0.95 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Soft wavy lines behind the hero text. Static, low contrast. */
function HeroLines() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" strokeWidth="1.5">
        <path d="M-40 560 C 200 470, 360 640, 620 540 S 1060 420, 1480 520" className="stroke-brand-600" opacity="0.55" />
        <path d="M-40 620 C 240 540, 420 700, 680 600 S 1100 500, 1480 590" className="stroke-brand-700" opacity="0.8" />
        <path d="M-40 500 C 180 420, 380 560, 600 470 S 1020 360, 1480 450" className="stroke-mark" opacity="0.18" />
        <path d="M-40 140 C 220 60, 420 200, 640 110 S 1080 20, 1480 100" className="stroke-brand-700" opacity="0.7" />
      </g>
    </svg>
  );
}

const platforms = [
  "Dynamics 365 Business Central",
  "Copilot and agents",
  "Salesforce Sales Cloud",
  "Service Cloud",
  "Agentforce",
  "Shopify Connector",
  "EDI",
];

export default function Hero() {
  return (
    <>
      <section className="relative mt-16 lg:mt-36 lg:px-6" aria-labelledby="hero-title">
        <ShapeDefs />
        {/* The panel: full-bleed on phones, an inset rounded block on desktop that the clip breaks out of */}
        <div className="relative bg-brand-800 text-canvas lg:rounded-[2.5rem]">
          <div className="absolute inset-0 overflow-hidden lg:rounded-[2.5rem]" aria-hidden="true">
            <HeroLines />
          </div>

          <MediaStage
            video={VIDEOS.conveyor}
            priority
            label="Illustration with sample data: an opportunity is marked Closed Won in Salesforce, the Sales Order Agent drafts the order in Business Central, it is released and invoiced, and the invoice status appears back in Salesforce."
            controlClassName="bottom-14 left-3 lg:bottom-4 lg:left-4"
            className="h-[420px] sm:h-[520px] lg:absolute lg:-top-12 lg:bottom-10 lg:right-10 lg:h-auto lg:w-[52%]"
            videoClassName="clip-wave-bottom lg:[clip-path:none] lg:rounded-[2rem] lg:shadow-elevated"
          >
            <SyncScene />
          </MediaStage>

          <div className="container-wide relative pb-14 pt-6 lg:flex lg:min-h-[640px] lg:items-center lg:py-20">
            <div className="lg:w-[40%]">
              <h1 id="hero-title" className="text-display lg:text-display-xl max-w-[16ch]">
                Business Central and Salesforce, working as one system
              </h1>
              <p className="mt-5 max-w-[46ch] text-body-lg text-brand-200">
                We&apos;re a Florida consulting team that also writes the code. We move companies off GP, NAV and
                QuickBooks, connect Business Central to Salesforce so sales and finance see the same customer, and put
                Copilot to work where it holds up.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href="/contact" variant="mark" size="lg">
                  {CTA_LABEL}
                </Button>
                <a
                  href={`tel:${CONTACT_PHONE_E164}`}
                  className="inline-flex min-h-[44px] items-center text-body font-semibold tabular underline decoration-brand-400 underline-offset-4 hover:decoration-canvas focus-visible:outline-mark"
                >
                  or call {CONTACT_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we work in: plain names, no logos (no partnership is implied) */}
      <section className="container-wide py-10 lg:py-12" aria-labelledby="platforms-title">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
          <h2 id="platforms-title" className="flex-none text-title text-ink">Platforms we work in</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-body text-ink-soft">
            {platforms.map((p, i) => (
              <li key={p} className="flex items-center gap-6">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-brand-400" aria-hidden="true" />}
                <span className={i === 0 ? "font-semibold text-ink" : ""}>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
