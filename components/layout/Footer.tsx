import Link from "next/link";
import Logo from "@/components/svg/Logo";
import {
  SITE_LEGAL_NAME,
  SITE_TAGLINE,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_E164,
  CONTACT_ADDRESS,
  SUPPORT_EMAIL,
  SERVICE_LINKS,
  PRODUCTS,
} from "@/lib/constants";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  { title: "Services", links: [...SERVICE_LINKS] },
  {
    title: "Products",
    links: [
      ...PRODUCTS.map((p) => ({ label: p.name, href: p.href })),
      { label: "Help center", href: "/help" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Industries", href: "/industries" },
      { label: "How we work", href: "/why-choose-us" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const legal = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms of service", href: "/terms-of-service" },
  { label: "App license (EULA)", href: "/eula" },
];

const linkCls =
  "inline-flex items-center min-h-[44px] text-caption text-ink-soft hover:text-ink hover:underline underline-offset-4 decoration-line-strong";

export default function Footer() {
  return (
    <footer className="bg-wash border-t border-line" role="contentinfo">
      <div className="container-wide pt-16 pb-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2.5 min-h-[44px]" aria-label="ERP Biz Apps, home">
            <Logo size={28} />
            <span className="font-display font-extrabold text-[1.0625rem] text-ink">ERP Biz Apps</span>
          </Link>
          <p className="mt-3 text-caption text-muted max-w-[34ch]">{SITE_TAGLINE}</p>

          <address className="not-italic mt-8 text-caption text-ink-soft space-y-1">
            <p>{CONTACT_ADDRESS}</p>
            <p>
              <a className={linkCls} href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              <a className={`${linkCls} tabular`} href={`tel:${CONTACT_PHONE_E164}`}>
                {CONTACT_PHONE}
              </a>
            </p>
            <p>
              App support:{" "}
              <a className={linkCls} href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>
            </p>
          </address>
        </div>

        <div className="lg:col-span-8 grid gap-10 grid-cols-2 sm:grid-cols-3">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-sans text-caption font-semibold text-ink mb-3">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="container-wide">
        <div className="double-rule border-ink/80" aria-hidden="true" />
        <div className="py-6 flex flex-col-reverse gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <p className="text-micro text-muted max-w-[90ch]">
            © {new Date().getFullYear()} {SITE_LEGAL_NAME}. Microsoft, Dynamics 365 and Business Central are
            trademarks of Microsoft Corporation. Salesforce is a trademark of Salesforce, Inc.
          </p>
          <ul className="flex flex-wrap gap-x-6 lg:flex-nowrap lg:shrink-0">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`${linkCls} whitespace-nowrap`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
