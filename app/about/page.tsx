import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import { Section, ScopeList } from "@/app/services/ServiceLayout";
import { CONTACT_ADDRESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "ERP Business Apps, LLC is a Middletown, Delaware company that implements and supports Business Central and Salesforce, and publishes Business Central apps.",
  alternates: { canonical: "https://erpbizapps.com/about" },
};

const link = "font-semibold text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700";

const howWeWork = [
  { title: "A written scope first", body: "Each phase has a written scope and a price before it starts. If something changes, the change is quoted before it's done." },
  { title: "The same people throughout", body: "Whoever scopes your project builds it and answers your support questions afterwards." },
  { title: "Your team in the sandbox early", body: "Your staff work in a sandbox during the project, so problems show up before go-live rather than after." },
  { title: "Standard first", body: "Configuration and existing AppSource apps before custom code. When we write code, it follows AppSource rules so updates install." },
  { title: "Documented", body: "You get notes on how your system is set up and why, so your team, or another partner, can pick it up." },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="container-wide pt-6 pb-section-sm">
        <div className="grid gap-10 lg:grid-cols-12">
          <h1 className="lg:col-span-5 text-display-sm md:text-display text-ink max-w-[16ch]">About ERP Biz Apps</h1>
          <div className="lg:col-span-7 space-y-5 text-body-lg text-ink-soft max-w-[62ch]">
            <p>
              ERP Business Apps, LLC is a small consulting and software company in Middletown, Delaware. We implement and
              support Microsoft Dynamics 365 Business Central and Salesforce for companies in the US and Canada, most
              of them in distribution, manufacturing and food.
            </p>
            <p>
              The same people do the consulting and write the code. That&apos;s why we also publish our own Business
              Central apps:{" "}
              <Link href="/products/prepayments" className={link}>ERP Prepayments</Link> and{" "}
              <Link href="/products/salesforce-integration" className={link}>Salesforce Integration</Link>, built for
              problems we kept meeting on client projects.
            </p>
            <p>
              Examples of that client work are on the <Link href="/" className={link}>home page</Link> and the{" "}
              <Link href="/industries" className={link}>industries page</Link>. We don&apos;t publish client names.
            </p>
          </div>
        </div>
      </section>

      <Section title="How we work">
        <ScopeList items={howWeWork} />
      </Section>

      <Section title="Where we are" tone="wash">
        <p className="text-body-lg text-ink-soft max-w-[60ch]">
          {CONTACT_ADDRESS}. We work with clients across the US and Canada.
        </p>
      </Section>

      <CTABanner title="Want to talk to the people who'd do the work?" />
    </>
  );
}
