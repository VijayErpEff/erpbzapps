"use client";

import {
  ManufacturingIcon,
  ProfServicesIcon,
  RetailIcon,
  WholesaleIcon,
  HealthcareIcon,
  NonprofitIcon,
} from "@/components/svg/IndustryIcons";
import CTABanner from "@/components/ui/CTABanner";
import FadeIn from "@/components/ui/FadeIn";

const industries = [
  {
    title: "Manufacturing and distribution",
    problem: "Inventory counts that don't match the ledger, and sales promising dates the warehouse can't hit.",
    setup:
      "Business Central items, locations, bins, assembly or production BOMs and purchasing, with Salesforce opportunities turning into sales orders that show real availability.",
    icon: ManufacturingIcon,
  },
  {
    title: "Wholesale and trade",
    problem: "Customer-specific prices kept in spreadsheets, and purchase orders raised from memory.",
    setup: "Price lists and discounts by customer group, reorder points, drop shipments, and vendor prepayments where suppliers want deposits.",
    icon: WholesaleIcon,
  },
  {
    title: "Professional services",
    problem: "Time in one tool, invoices in another, and nobody sure which projects make money.",
    setup: "Business Central jobs with budgets, time and expense posting, billing schedules and customer deposits, tied to the Salesforce opportunity that won the work.",
    icon: ProfServicesIcon,
  },
  {
    title: "Retail and e-commerce",
    problem: "Web orders re-keyed into the ERP, and stock oversold on the website.",
    setup: "Shopify, WooCommerce or Magento connected to Business Central for orders, inventory and prices, with payments matched in the bank reconciliation.",
    icon: RetailIcon,
  },
  {
    title: "Healthcare businesses",
    problem: "Back-office finance and purchasing for clinics, labs and suppliers running on entry-level tools.",
    setup: "Finance, purchasing, inventory and multi-location reporting in Business Central. We work on the business side, not on patient records systems.",
    icon: HealthcareIcon,
  },
  {
    title: "Nonprofits and education",
    problem: "Restricted grants tracked in spreadsheets next to the books.",
    setup: "Dimensions in Business Central for funds, grants and programs, and Salesforce for donors and constituents, so reports come from one set of numbers.",
    icon: NonprofitIcon,
  },
];

export default function IndustriesContent() {
  return (
    <>
      <section className="pt-8 pb-section-sm">
        <div className="container-wide">
          <h1 className="text-display text-ink max-w-[18ch]">
            Different industries, <span className="mark">the same month-end</span>.
          </h1>
          <p className="text-body-lg text-muted mt-5 max-w-[60ch]">
            The software is the same everywhere. What changes is how inventory, projects and customers need to be set
            up. These are the businesses we see most, and what usually goes wrong for them.
          </p>
        </div>
      </section>

      <section className="pb-section">
        <ul className="container-wide border-t border-ink">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <li key={industry.title} className="border-b border-line">
                <FadeIn delay={index * 0.04} className="grid gap-6 py-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-3 h-[120px] rounded-lg bg-wash border border-line overflow-hidden" aria-hidden="true">
                    <Icon />
                  </div>
                  <h2 className="md:col-span-3 text-headline text-ink">{industry.title}</h2>
                  <dl className="md:col-span-6 grid gap-4 sm:grid-cols-2 text-body">
                    <div>
                      <dt className="text-caption font-semibold text-copper-600">Usually goes wrong</dt>
                      <dd className="text-ink-soft mt-1">{industry.problem}</dd>
                    </div>
                    <div>
                      <dt className="text-caption font-semibold text-brand-700">What we set up</dt>
                      <dd className="text-ink-soft mt-1">{industry.setup}</dd>
                    </div>
                  </dl>
                </FadeIn>
              </li>
            );
          })}
        </ul>
      </section>

      <CTABanner
        title="Not on the list?"
        subtitle="Tell us how your business runs. If Business Central or Salesforce is a poor fit, we'll say so."
        buttonText="Book a call"
        buttonHref="/contact"
      />
    </>
  );
}
