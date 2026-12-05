import Link from "next/link";
import Button from "@/components/ui/Button";
import FadeIn, { FadeInStagger, FadeInChild } from "@/components/ui/FadeIn";
import { PRODUCTS } from "@/lib/constants";

/* Shared building blocks for the /services/* pages. One layout system,
   with each page supplying its own copy and illustrations. */

export type Offering = {
  title: string;
  description: string;
  Illustration?: React.ComponentType;
};

export type Faq = { q: string; a: string };

/** Hero: statement and actions on the left (7), a short scope sheet on the right (4). */
export function ServiceHero({
  title,
  intro,
  mark,
  label,
  facts,
  ctaText = "Book a call",
}: {
  title: React.ReactNode;
  intro: string;
  mark?: React.ReactNode;
  label?: string;
  facts?: [string, string][];
  ctaText?: string;
}) {
  return (
    <section className="pt-8 pb-section-sm">
      <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          {(mark || label) && (
            <p className="flex items-center gap-3 text-caption text-muted mb-6">
              {mark}
              {label}
            </p>
          )}
          <h1 className="text-display text-ink max-w-[18ch]">{title}</h1>
          <p className="text-body-lg text-muted mt-6 max-w-[58ch]">{intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/contact" size="lg">
              {ctaText}
            </Button>
            <Button href="/services" variant="ghost">
              All services
            </Button>
          </div>
        </div>

        {facts && facts.length > 0 && (
          <dl className="lg:col-span-4 lg:col-start-9 border-t-2 border-ink text-body">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 py-3 border-b border-line">
                <dt className="text-muted">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

/** What's included: the first offering gets a full-width feature row, the rest sit in a two-column grid. */
export function OfferingSection({
  title,
  intro,
  items,
}: {
  title: string;
  intro?: string;
  items: Offering[];
}) {
  const [lead, ...rest] = items;
  const LeadArt = lead.Illustration;
  return (
    <section className="py-section-sm border-t border-line">
      <div className="container-wide">
        <div className="max-w-3xl mb-10">
          <h2 className="text-display-sm text-ink">{title}</h2>
          {intro && <p className="text-body-lg text-muted mt-4 max-w-[60ch]">{intro}</p>}
        </div>

        <FadeIn className="card-surface grid overflow-hidden md:grid-cols-12">
          {LeadArt && (
            <div className="md:col-span-7 bg-wash border-b md:border-b-0 md:border-r border-line h-[220px] md:h-auto p-4" aria-hidden="true">
              <LeadArt />
            </div>
          )}
          <div className={`${LeadArt ? "md:col-span-5" : "md:col-span-12"} p-6 md:p-10 flex flex-col justify-center`}>
            <h3 className="text-headline text-ink">{lead.title}</h3>
            <p className="text-body text-muted mt-3">{lead.description}</p>
          </div>
        </FadeIn>

        <FadeInStagger className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.map((item, i) => {
            const Art = item.Illustration;
            return (
              <FadeInChild key={item.title} index={i} className="card-surface overflow-hidden flex flex-col">
                {Art && (
                  <div className="h-[150px] bg-wash border-b border-line px-4" aria-hidden="true">
                    <Art />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-title text-ink">{item.title}</h3>
                  <p className="text-body text-muted mt-2">{item.description}</p>
                </div>
              </FadeInChild>
            );
          })}
        </FadeInStagger>
      </div>
    </section>
  );
}

/** Reasons and benefits: a dark green band with a ruled two-column list. */
export function BenefitsBand({
  title,
  intro,
  items,
}: {
  title: string;
  intro?: string;
  items: { title: string; body?: string }[];
}) {
  return (
    <section className="py-section bg-brand-900 text-canvas">
      <div className="container-wide grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-display-sm text-canvas max-w-[16ch]">{title}</h2>
          {intro && <p className="text-body-lg text-brand-200 mt-4 max-w-[38ch]">{intro}</p>}
        </div>
        <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 border-t border-brand-700">
          {items.map((b) => (
            <li key={b.title} className="py-6 border-b border-brand-700">
              <h3 className="font-sans text-title text-canvas">{b.title}</h3>
              {b.body && <p className="text-body text-brand-200 mt-2">{b.body}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A real sequence: numbered because order matters. */
export function ProcessSteps({
  title,
  intro,
  steps,
}: {
  title: string;
  intro?: string;
  steps: { title: string; description: string; Illustration?: React.ComponentType }[];
}) {
  return (
    <section className="py-section-sm border-t border-line">
      <div className="container-wide grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-display-sm text-ink max-w-[14ch]">{title}</h2>
          {intro && <p className="text-body text-muted mt-4 max-w-[38ch]">{intro}</p>}
        </div>
        <ol className="lg:col-span-8 border-t border-ink">
          {steps.map((s, i) => {
            const Art = s.Illustration;
            return (
              <li key={s.title} className="grid gap-4 py-7 border-b border-line sm:grid-cols-[3.5rem_1fr_10rem] sm:items-start">
                <span className="font-display text-title text-brand-600 tabular" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-title text-ink">{s.title}</h3>
                  <p className="text-body text-muted mt-2 max-w-[56ch]">{s.description}</p>
                </div>
                {Art && (
                  <div className="hidden sm:block h-20 rounded-md bg-wash border border-line overflow-hidden" aria-hidden="true">
                    <Art />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Points a service page at the related app. */
export function ProductCallout({ slug, lead }: { slug: (typeof PRODUCTS)[number]["slug"]; lead: string }) {
  const product = PRODUCTS.find((p) => p.slug === slug)!;
  return (
    <section className="py-section-sm">
      <div className="container-wide">
        <Link
          href={product.href}
          className="card-hover group grid gap-6 p-6 md:p-10 md:grid-cols-12 md:items-center bg-surface"
        >
          <div className="md:col-span-8">
            <p className="text-caption text-copper-600 font-semibold">Our app · Coming to Microsoft AppSource</p>
            <h2 className="text-display-sm text-ink mt-2 group-hover:text-brand-700 transition-colors duration-fast">
              {product.name}
            </h2>
            <p className="text-body-lg text-muted mt-3 max-w-[60ch]">{lead}</p>
          </div>
          <span className="md:col-span-4 md:justify-self-end inline-flex items-center gap-2 text-body font-semibold text-brand-700">
            See {product.name}
            <span aria-hidden="true" className="transition-transform duration-fast ease-out group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </div>
    </section>
  );
}

/** Visible FAQ plus matching FAQPage structured data, from one source. */
export function FaqSection({ title = "Questions we get", faqs }: { title?: string; faqs: Faq[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="py-section-sm border-t border-line">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-wide grid gap-10 lg:grid-cols-12">
        <h2 className="lg:col-span-4 text-display-sm text-ink">{title}</h2>
        <dl className="lg:col-span-8 border-t border-ink">
          {faqs.map((f) => (
            <div key={f.q} className="py-6 border-b border-line">
              <dt className="text-title text-ink">{f.q}</dt>
              <dd className="text-body text-muted mt-2 max-w-[64ch]">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
