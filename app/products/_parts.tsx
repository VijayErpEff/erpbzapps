import Link from "next/link";
import Button from "@/components/ui/Button";

/** SoftwareApplication JSON-LD. No offers or ratings: there are none yet. */
export function ProductJsonLd({ name, description, url }: { name: string; description: string; url: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Microsoft Dynamics 365 Business Central",
    publisher: { "@type": "Organization", name: "ERP Business Apps, LLC", url: "https://erpbizapps.com" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Requirements as a two-column spec sheet. */
export function SpecSheet({ rows }: { rows: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="border-t-2 border-ink">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 sm:grid-cols-[minmax(10rem,14rem)_1fr] sm:gap-6 py-4 border-b border-line">
          <dt className="text-caption font-semibold text-ink">{r.label}</dt>
          <dd className="text-body text-ink-soft">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** "Coming to AppSource" band with the two next steps. */
export function AvailabilityBand({ product, helpHref }: { product: string; helpHref: string }) {
  return (
    <section className="bg-brand-800 text-canvas" aria-labelledby="availability-title">
      <div className="container-wide py-section-sm grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-caption font-semibold text-mark">
            <span className="h-2 w-2 rounded-full bg-mark" aria-hidden="true" />
            Coming to Microsoft AppSource
          </p>
          <h2 id="availability-title" className="mt-3 text-display-sm text-canvas max-w-[22ch]">
            {product} isn&apos;t listed yet. You can still use it.
          </h2>
          <p className="mt-4 text-body-lg text-brand-200 max-w-[52ch]">
            Want it before the listing goes live, or want to see it on your own data first? We&apos;ll install it in a
            sandbox and walk your team through it.
          </p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9 flex flex-col sm:flex-row lg:flex-col gap-3">
          <Button href="/contact" variant="mark" size="lg">
            Ask for early access or a demo
          </Button>
          <Link
            href={helpHref}
            className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-brand-500 px-5 text-body font-semibold text-canvas hover:bg-brand-700 hover:border-brand-300 active:bg-brand-900 transition-colors duration-fast"
          >
            Read the setup guide
          </Link>
        </div>
      </div>
    </section>
  );
}
