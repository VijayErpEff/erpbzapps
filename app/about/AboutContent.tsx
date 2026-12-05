import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import CTABanner from "@/components/ui/CTABanner";
import { PRODUCTS, SERVICE_LINKS, CONTACT_ADDRESS } from "@/lib/constants";

const practices = [
  {
    title: "We start from your chart of accounts",
    body: "Before any configuration, we walk through how you post today: G/L structure, dimensions, posting groups, month-end steps. The system is set up around that, not around a demo company.",
  },
  {
    title: "Fixed scope, written down",
    body: "Each phase has a written scope and a price before work starts. If something new comes up, you see a change estimate and decide. No open-ended hourly drift.",
  },
  {
    title: "You test with your own data",
    body: "Migration runs into a sandbox first. Your team posts real transactions there and signs off before anything touches production.",
  },
  {
    title: "Small enough to answer the phone",
    body: "You work with the people doing the configuration and the code. Questions go to them directly, not through an account manager.",
  },
];

export default function AboutContent() {
  return (
    <>
      {/* Hero: statement left, facts sheet right */}
      <section className="pt-8 pb-section-sm">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="text-display text-ink max-w-[16ch]">
              A small team that knows Business Central <span className="mark">and</span> Salesforce.
            </h1>
            <p className="text-body-lg text-muted mt-6 max-w-[56ch]">
              ERP Business Apps, LLC implements and supports Microsoft Dynamics 365 Business Central and Salesforce
              for small and mid-size companies. We also build Business Central apps for the gaps we kept running into
              on projects.
            </p>
          </div>

          <dl className="lg:col-span-4 lg:col-start-9 border-t-2 border-ink text-body">
            {[
              ["Company", "ERP Business Apps, LLC"],
              ["Based in", CONTACT_ADDRESS],
              ["Serving", "United States and Canada"],
              ["Platforms", "Business Central, Salesforce"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3 border-b border-line">
                <dt className="text-muted">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we do: two ledgers side by side */}
      <section className="py-section-sm border-t border-line">
        <div className="container-wide grid gap-14 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <h2 className="text-display-sm text-ink">Services</h2>
            <p className="text-body text-muted mt-3 max-w-[44ch]">
              Implementation, customization, integration and ongoing support, priced per phase.
            </p>
            <ul className="mt-8 border-t border-line">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href} className="border-b border-line">
                  <Link
                    href={s.href}
                    className="group flex items-center justify-between min-h-[52px] text-body-lg text-ink hover:text-brand-700"
                  >
                    {s.label}
                    <span
                      aria-hidden="true"
                      className="text-muted transition-transform duration-fast ease-out group-hover:translate-x-1 group-hover:text-brand-700"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <h2 className="text-display-sm text-ink">Apps</h2>
            <p className="text-body text-muted mt-3 max-w-[48ch]">
              Two Business Central extensions, built from problems we solved by hand on client projects. Both are on
              their way to Microsoft AppSource for the US and Canada.
            </p>
            <div className="mt-8 grid gap-4">
              {PRODUCTS.map((p) => (
                <Link key={p.href} href={p.href} className="card-hover block p-6 group">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-headline text-ink group-hover:text-brand-700">{p.name}</h3>
                    <span className="text-micro text-copper-600 font-semibold whitespace-nowrap">Coming to AppSource</span>
                  </div>
                  <p className="text-body text-muted mt-2">{p.brief}</p>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How we work: ruled, numbered only because it reads in order */}
      <section className="py-section bg-surface border-y border-line">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-display-sm text-ink max-w-[14ch]">How we run a project</h2>
            <p className="text-body text-muted mt-4 max-w-[36ch]">
              What working with us looks like in practice, from the first call to go-live.
            </p>
          </div>
          <ol className="lg:col-span-8 border-t border-ink">
            {practices.map((p, i) => (
              <li key={p.title} className="grid gap-2 sm:grid-cols-[3.5rem_1fr] py-7 border-b border-line">
                <span className="font-display text-title text-brand-600 tabular" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-title text-ink">{p.title}</h3>
                  <p className="text-body text-muted mt-2 max-w-[62ch]">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner
        title="Tell us what's slowing your month-end."
        subtitle="A 30-minute call with the people who would do the work. No slide deck."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
