import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import { PHOTOS } from "@/lib/photos";
import { ServiceHero, Section, ScopeList, FaqSection, type Faq } from "../ServiceLayout";

const DESCRIPTION =
  "AL extensions for Business Central, Apex and Flow for Salesforce, and Power Platform apps, written to AppSource standards so updates install cleanly.";

export const metadata: Metadata = {
  title: "AL extensions and custom development",
  description: DESCRIPTION,
  keywords: ["AL extension developer", "Business Central customization", "Business Central developer", "Apex developer", "Power Apps Business Central"],
  alternates: { canonical: "https://erpbizapps.com/services/custom-development" },
  openGraph: { title: "AL extensions and custom development | ERP Biz Apps", description: DESCRIPTION, url: "https://erpbizapps.com/services/custom-development", type: "website" },
};

const work = [
  { title: "Business Central extensions", body: "New fields, tables, pages and processes in AL. Examples from client work: catch weights and case weight tracking, allergen labels, rebate and marketing allowance posting, commission reports, credit holds." },
  { title: "Reports and documents", body: "Invoice, order confirmation, pick list, label and check layouts, and Power BI reports on Business Central's API pages." },
  { title: "Salesforce", body: "Flow first, Apex when Flow can't do it, with tests that pass Salesforce's coverage rules." },
  { title: "Power Platform", body: "Power Apps and Power Automate for jobs that sit next to Business Central, such as a shop-floor or field app for people without a Business Central licence." },
  { title: "Upkeep", body: "Microsoft updates Business Central twice a year and retires old code on a published schedule. We test extensions against each release preview and fix what it breaks before your update window." },
];

const faqs: Faq[] = [
  {
    q: "Who owns the code?",
    a: "Ownership is set in the agreement for each project. We'll discuss it before work starts, along with where the source is kept.",
  },
  {
    q: "Configuration or code?",
    a: "Configuration and existing AppSource apps first. We write code when they can't do the job, and we'll tell you which case you're in before quoting.",
  },
];

export default function CustomDevelopmentPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Custom development" }]} />
      <ServiceHero
        title="AL extensions and custom development"
        intro={<p>When configuration and existing apps don&apos;t cover a process, we write the extension. Everything follows Microsoft&apos;s AppSource rules, even for private apps, so your twice-yearly updates install.</p>}
        photo={PHOTOS["lathe"]}
      />
      <Section title="What we build">
        <ScopeList items={work} />
      </Section>
      <FaqSection faqs={faqs} />
      <CTABanner title="Have a process Business Central doesn't handle?" subtitle="Describe it in a few sentences. We'll tell you whether it needs code." />
    </>
  );
}
