import Breadcrumbs from "@/components/ui/Breadcrumbs";

export type TocItem = { id: string; label: string };

/** Page header for guides and legal documents. */
export function DocHeader({
  crumbs,
  title,
  intro,
  meta,
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  intro?: React.ReactNode;
  meta?: { label: string; value: React.ReactNode }[];
}) {
  return (
    <>
      <Breadcrumbs width="main" items={crumbs} />
      <header className="container-main pt-8 pb-10 md:pb-14 border-b border-line">
        <h1 className="text-display text-ink max-w-[20ch]">{title}</h1>
        {intro && <div className="mt-5 text-body-lg text-ink-soft max-w-[62ch]">{intro}</div>}
        {meta && meta.length > 0 && (
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-caption">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-muted">{m.label}</dt>
                <dd className="text-ink font-semibold tabular">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>
    </>
  );
}

function TocList({ items }: { items: TocItem[] }) {
  return (
    <ol className="text-caption">
      {items.map((t) => (
        <li key={t.id}>
          <a
            href={`#${t.id}`}
            className="flex min-h-[40px] items-center border-b border-line text-ink-soft hover:text-ink hover:bg-wash active:bg-line/60 px-2 -mx-2 rounded-sm transition-colors duration-fast"
          >
            {t.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Two-column document body: sticky contents on desktop, a collapsible
 * "On this page" list on small screens, prose on the right.
 */
export function DocBody({ toc, children }: { toc?: TocItem[]; children: React.ReactNode }) {
  return (
    <div className="container-main py-12 md:py-16 grid gap-10 lg:grid-cols-12">
      {toc && toc.length > 0 && (
        <>
          <details className="lg:hidden border border-line rounded-md bg-surface">
            <summary className="cursor-pointer min-h-[48px] flex items-center px-4 text-caption font-semibold text-ink">
              On this page
            </summary>
            <div className="px-4 pb-3">
              <TocList items={toc} />
            </div>
          </details>
          <aside className="hidden lg:block lg:col-span-3" aria-label="On this page">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
              <p className="text-caption font-semibold text-ink mb-2">On this page</p>
              <TocList items={toc} />
            </div>
          </aside>
        </>
      )}
      <article className={`prose-erp ${toc && toc.length > 0 ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-9"}`}>
        {children}
      </article>
    </div>
  );
}

/** A callout set off by a full hairline box and a tinted fill (no side stripe). */
export function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-md border border-brand-200 bg-brand-50 px-5 py-4 text-body text-ink-soft">
      <p className="font-semibold text-brand-800 mb-1">{title}</p>
      <div className="[&>p]:mb-2 [&>p:last-child]:mb-0">{children}</div>
    </div>
  );
}

/** Small JSON-LD helper */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
