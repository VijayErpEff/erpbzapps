import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import { PHOTOS } from "@/lib/photos";
import { ServiceHero, Section, ScopeList, FaqSection, type Faq } from "../ServiceLayout";

const DESCRIPTION =
  "Business Central and Salesforce support after go-live: questions, fixes, Microsoft update testing, job queue monitoring and small improvements, on a monthly plan.";

export const metadata: Metadata = {
  title: "Business Central and Salesforce support",
  description: DESCRIPTION,
  keywords: ["Business Central support", "Business Central managed services", "Salesforce admin support", "Business Central update testing"],
  alternates: { canonical: "https://erpbizapps.com/services/support" },
  openGraph: { title: "Business Central and Salesforce support | ERP Biz Apps", description: DESCRIPTION, url: "https://erpbizapps.com/services/support", type: "website" },
};

const included = [
  { title: "Questions and fixes", body: "By email or phone, from people who know how your system is set up." },
  { title: "Update testing", body: "Microsoft releases a major Business Central update in spring and autumn. We run it in a sandbox against your extensions and integrations, and schedule your production update in the admin center once it passes." },
  { title: "Monitoring", body: "Job queue errors, failed integration records and Business Central telemetry, checked before your users notice." },
  { title: "Small improvements", body: "New reports, fields and workflow changes from a monthly allowance of hours." },
  { title: "Salesforce admin", body: "Users, permission sets, page layouts, reports and Flow changes." },
];

const faqs: Faq[] = [
  {
    q: "Can you support a system someone else implemented?",
    a: "Yes. We start with a review of the setup, extensions and open issues, so we know what we're taking on.",
  },
  {
    q: "What does support cost?",
    a: "It's a monthly plan sized to your users and how much change you expect. We'll quote it after the review.",
  },
];

export default function SupportPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Support" }]} />
      <ServiceHero
        title="Support after go-live"
        intro={<p>A monthly plan for companies on Business Central, Salesforce or both: answers, fixes, update testing and small improvements from a team that knows your setup.</p>}
        photo={PHOTOS["desk-laptop"]}
      />
      <Section title="What the plan covers">
        <ScopeList items={included} />
      </Section>
      <FaqSection faqs={faqs} />
      <CTABanner title="Need help with a system already live?" subtitle="Tell us what you run and what keeps coming up." />
    </>
  );
}
