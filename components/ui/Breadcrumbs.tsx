import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  /** Match the container of the page header below. */
  width?: "wide" | "main";
};

export default function Breadcrumbs({ items, width = "wide" }: BreadcrumbsProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `https://erpbizapps.com${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={`${width === "wide" ? "container-wide" : "container-main"} pt-20 md:pt-24`}>
        <ol className="flex flex-wrap items-center gap-1 text-caption text-muted">
          {items.map((item, index) => (
            <li key={item.label} className="flex items-center gap-1">
              {index > 0 && (
                <span className="text-line-strong" aria-hidden="true">/</span>
              )}
              {item.href ? (
                <Link href={item.href} className="inline-flex items-center min-h-[44px] hover:text-ink underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span className="text-ink-soft" aria-current="page">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
