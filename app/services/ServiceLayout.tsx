import Link from "next/link";
import Button from "@/components/ui/Button";
import PhotoFigure from "@/components/ui/PhotoFigure";
import { CONTACT_PHONE, CONTACT_PHONE_E164, CTA_LABEL, PRODUCTS } from "@/lib/constants";
import type { Photo } from "@/lib/photos";

/* Building blocks for the /services/* pages. Deliberately plain: headings, prose,
   ruled lists and one photo. Each page supplies its own copy. */

export type ScopeItem = { title: string; body: React.ReactNode };
export type Faq = { q: string; a: string };

/** Page opening: title, intro and the one call to action on the left; a photo on the right. */
export function ServiceHero({
  title,
  intro,
  photo,
  photoCaption,
}: {
  title: string;
  intro: React.ReactNode;
  photo?: Photo;
  photoCaption?: string;
}) {
  return (
    <section className="pt-6 pb-section-sm">
      <div className="container-wide grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <h1 className="text-display-sm md:text-display text-ink max-w-[20ch]">{title}</h1>
          <div className="mt-6 text-body-lg text-ink-soft max-w-[58ch] space-y-4">{intro}</div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/contact" size="lg">
              {CTA_LABEL}
            </Button>
            <a
              href={`tel:${CONTACT_PHONE_E164}`}
              className="inline-flex min-h-[44px] items-center text-body font-semibold text-ink tabular underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              or call {CONTACT_PHONE}
            </a>
          </div>
        </div>
        {photo && (
          <PhotoFigure
            photo={photo}
            caption={photoCaption}
            priority
            className="lg:col-span-6 lg:-mr-[4vw] xl:-mr-[6vw]"
            imgClassName="aspect-[4/3] rounded-sm"
          />
        )}
      </div>
    </section>
  );
}

/** A titled section with an optional lead paragraph. Title sits in a narrow left column. */
export function Section({
  title,
  lead,
  children,
  tone = "plain",
}: {
  title: string;
  lead?: React.ReactNode;
  children: React.ReactNode;
  tone?: "plain" | "wash";
}) {
  return (
    <section className={`py-section-sm ${tone === "wash" ? "bg-wash border-y border-line" : "border-t border-line"}`}>
      <div className="container-wide grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-headline text-ink max-w-[22ch]">{title}</h2>
          {lead && <div className="mt-3 text-body text-ink-soft max-w-[40ch]">{lead}</div>}
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

/** Scope as a ruled definition list: term on the left, detail on the right. */
export function ScopeList({ items }: { items: ScopeItem[] }) {
  return (
    <dl className="border-t border-ink">
      {items.map((it) => (
        <div key={it.title} className="grid gap-1 py-5 border-b border-line sm:grid-cols-[14rem_1fr] sm:gap-8">
          <dt className="font-semibold text-ink">{it.title}</dt>
          <dd className="text-body text-ink-soft max-w-[62ch]">{it.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** An anonymised note from real project work. */
export function WorkNote({ client, children }: { client: string; children: React.ReactNode }) {
  return (
    <div className="max-w-[64ch]">
      <p className="text-caption font-semibold text-brand-700">{client}</p>
      <div className="mt-2 text-body-lg text-ink space-y-3">{children}</div>
    </div>
  );
}

/** A real sequence, so it's numbered. */
export function Steps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="border-t border-ink">
      {steps.map((s, i) => (
        <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5 border-b border-line">
          <span className="font-semibold text-brand-700 tabular" aria-hidden="true">
            {i + 1}.
          </span>
          <div>
            <h3 className="text-title text-ink">{s.title}</h3>
            <p className="mt-1 text-body text-ink-soft max-w-[62ch]">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Points a service page at one of our apps, as a plain line rather than a card. */
export function ProductNote({ slug, children }: { slug: (typeof PRODUCTS)[number]["slug"]; children: React.ReactNode }) {
  const product = PRODUCTS.find((p) => p.slug === slug)!;
  return (
    <p className="text-body text-ink-soft max-w-[62ch]">
      {children}{" "}
      <Link
        href={product.href}
        className="font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700"
      >
        {product.name}
      </Link>
      .
    </p>
  );
}

/** Visible FAQ plus matching FAQPage structured data, from one source. */
export function FaqSection({ title = "Common questions", faqs }: { title?: string; faqs: Faq[] }) {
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
    <Section title={title}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <dl className="border-t border-ink">
        {faqs.map((f) => (
          <div key={f.q} className="py-5 border-b border-line">
            <dt className="text-title text-ink">{f.q}</dt>
            <dd className="text-body text-ink-soft mt-2 max-w-[64ch]">{f.a}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
