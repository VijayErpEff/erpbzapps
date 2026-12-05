import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business Central implementation and migration, Salesforce setup and integration, Copilot and agents, AL extensions and support after go-live.",
  alternates: { canonical: "https://erpbizapps.com/services" },
};

const link = "font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700";

const services = [
  {
    href: "/services/business-central",
    title: "Business Central",
    body: "New implementations, moves from Dynamics GP, NAV, QuickBooks or spreadsheets, and fixes to setups that never quite worked. Finance, inventory, warehouse and manufacturing.",
  },
  {
    href: "/services/salesforce",
    title: "Salesforce",
    body: "Sales Cloud and Service Cloud set up or cleaned up, and connected to Business Central so sales and finance see the same customers and orders.",
  },
  {
    href: "/services/ai",
    title: "Copilot and agents",
    body: "Which AI features in Business Central and Salesforce are worth switching on, and a pilot on your own data before anyone depends on them.",
  },
  {
    href: "/services/integration",
    title: "Integration",
    body: "Shopify, EDI, sales tax services, bank files, payroll and Salesforce, connected to Business Central with errors your team can see.",
  },
  {
    href: "/services/custom-development",
    title: "Custom development",
    body: "AL extensions, reports and layouts, Apex and Flow, and Power Apps, written so Microsoft's updates install cleanly.",
  },
  {
    href: "/services/support",
    title: "Support",
    body: "A monthly plan after go-live: questions, fixes, update testing and small improvements.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <section className="container-wide pt-6 pb-section">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h1 className="text-display-sm md:text-display text-ink">Services</h1>
            <p className="mt-5 text-body-lg text-ink-soft max-w-[40ch]">
              Most projects start with Business Central. Salesforce, integrations and AI usually come once the ERP is
              in good order.
            </p>
          </div>
          <ul className="lg:col-span-8 border-t border-ink">
            {services.map((s) => (
              <li key={s.href} className="border-b border-line">
                <Link href={s.href} className="group grid gap-2 py-6 sm:grid-cols-[12rem_1fr_auto] sm:gap-8 sm:items-baseline -mx-3 px-3 rounded-sm hover:bg-wash active:bg-line/40 transition-colors duration-fast">
                  <h2 className="text-title text-ink group-hover:text-brand-700">{s.title}</h2>
                  <p className="text-body text-ink-soft max-w-[60ch]">{s.body}</p>
                  <span aria-hidden="true" className="hidden sm:block text-brand-700 transition-transform duration-fast ease-out group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-12 text-body text-ink-soft max-w-[70ch] lg:ml-[calc(33.333%+0.5rem)]">
          We also publish Business Central apps. See <Link href="/products" className={link}>Products</Link>.
        </p>
      </section>
      <CTABanner title="Not sure which of these you need?" subtitle="Tell us what's going wrong. We'll say where we'd start." />
    </>
  );
}
