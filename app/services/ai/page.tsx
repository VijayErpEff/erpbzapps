import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import { PHOTOS } from "@/lib/photos";
import { ServiceHero, Section, ScopeList, Steps, FaqSection, type Faq } from "../ServiceLayout";

const DESCRIPTION =
  "Copilot and agents in Business Central, Agentforce in Salesforce: which features are worth switching on, what they cost to run, and how to pilot them safely on your own data.";

export const metadata: Metadata = {
  title: "Copilot, Business Central agents and Agentforce",
  description: DESCRIPTION,
  keywords: ["Business Central Copilot", "Sales Order Agent", "Payables Agent", "Agentforce consultant", "Business Central AI"],
  alternates: { canonical: "https://erpbizapps.com/services/ai" },
  openGraph: { title: "Copilot, Business Central agents and Agentforce | ERP Biz Apps", description: DESCRIPTION, url: "https://erpbizapps.com/services/ai", type: "website" },
};

/* Product names and availability checked against Microsoft's Business Central release
   plans and Salesforce's Agentforce material, December 2026. Re-check before editing. */
const features = [
  {
    title: "Copilot in Business Central",
    body: "Bank reconciliation matching, item and marketing text, analysis of list data, and chat over your own records. Most of it is included in the licence and only needs switching on and checking.",
  },
  {
    title: "Sales Order Agent",
    body: "Reads quote and order requests that arrive by email, checks items and availability, and prepares the sales quote or order for someone to review and send.",
  },
  {
    title: "Payables Agent",
    body: "Picks up vendor invoices from the accounts payable mailbox and prepares purchase invoices for approval. Compare it with a document capture app before choosing; for some invoice volumes the app is still the better fit.",
  },
  {
    title: "Agentforce",
    body: "Agents and Prompt Builder templates for sales and service teams in Salesforce, limited to the topics and actions you allow.",
  },
  {
    title: "Agentforce with Business Central data",
    body: "For an agent to answer “where is my order” or “what does this customer owe”, Business Central data has to reach Salesforce: synced into Salesforce records, read live through external objects, or fetched by an action that calls Business Central's API. Which one depends on how fresh the answer must be.",
  },
];

const steps = [
  { title: "Pick one process", body: "Usually order entry from email or vendor invoices. We write down how it works today and what a correct result looks like." },
  { title: "Prepare data and permissions", body: "Clean the item names, customer records and email routing the agent will rely on, and give it a role limited to the documents it handles." },
  { title: "Pilot with review", body: "The agent prepares, your team reviews. We track what reviewers change and adjust setup and data until the corrections are rare." },
  { title: "Decide", body: "Extend it, or switch it off. Either way you know what it costs to run at your volume." },
];

const faqs: Faq[] = [
  {
    q: "Do we need Business Central online?",
    a: "Yes. Copilot and the agents are only available in Business Central online.",
  },
  {
    q: "What does it cost to run?",
    a: "Some Copilot features are included in Business Central licences. Agents are billed per use, through Microsoft Copilot Credits on the Business Central side and Flex Credits for Agentforce. We estimate the running cost at your volumes before a pilot.",
  },
  {
    q: "Is our data used to train the models?",
    a: "Microsoft and Salesforce both publish terms for these features covering data use and retention. We go through the terms for each feature you plan to switch on, and the settings that control it.",
  },
  {
    q: "Are these features mature?",
    a: "Some are new and change with each release. That's why we pilot on your own data before recommending anything for daily use.",
  },
];

export default function AIServicePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Copilot and agents" }]} />
      <ServiceHero
        title="Copilot and agents in Business Central and Salesforce"
        intro={
          <p>
            Both products now ship with AI features and agents. We help you work out which are worth switching on,
            prepare the data and permissions they depend on, and pilot them with your team reviewing the results.
          </p>
        }
        photo={PHOTOS["desk-notebook"]}
      />

      <Section title="What's available">
        <ScopeList items={features} />
      </Section>

      <Section title="How we run a pilot" tone="wash">
        <Steps steps={steps} />
      </Section>

      <FaqSection faqs={faqs} />

      <CTABanner title="Thinking about Copilot or agents?" subtitle="Tell us which process you'd hand over first. We'll tell you whether the current features can do it." />
    </>
  );
}
