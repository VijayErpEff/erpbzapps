import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import AgentIllustration from "@/components/svg/AgentIllustration";
import {
  ServiceHero,
  OfferingSection,
  ProcessSteps,
  BenefitsBand,
  FaqSection,
  type Offering,
  type Faq,
} from "../ServiceLayout";

const DESCRIPTION =
  "AI consulting for Business Central and Salesforce: Copilot, the Sales Order and Payables agents, Agentforce, Prompt Builder and custom agents, set up on your data with a person approving the output.";

export const metadata: Metadata = {
  title: "AI and Agents for Business Central and Salesforce",
  description: DESCRIPTION,
  keywords: [
    "Business Central Copilot",
    "Business Central agents",
    "Sales Order Agent",
    "Payables Agent",
    "Agentforce consulting",
    "Salesforce AI implementation",
    "AI agents for ERP",
    "Copilot consultant",
  ],
  alternates: { canonical: "https://erpbizapps.com/services/ai" },
  openGraph: {
    title: "AI and Agents for Business Central and Salesforce | ERP Biz Apps",
    description: DESCRIPTION,
    type: "website",
    url: "https://erpbizapps.com/services/ai",
  },
};

/* Product names checked against Microsoft's Business Central release plans and
   Salesforce's Agentforce announcements (December 2026). Re-check when updating. */
const offerings: Offering[] = [
  {
    title: "Business Central agents and Copilot",
    description:
      "The Sales Order Agent for quotes and orders that arrive by email, the Payables Agent for vendor invoices, and the Copilot features already in your license: bank reconciliation matching, marketing text, analysis. We set them up, limit what they can touch, and test them on your own records before anyone relies on them.",
    Illustration: AgentIllustration,
  },
  {
    title: "Agentforce in Salesforce",
    description:
      "Agents for service and sales, Prompt Builder templates your reps actually use, and the topics, actions and guardrails that keep an agent on task.",
  },
  {
    title: "Custom agents and AI extensions",
    description:
      "When the built-in agents don't fit, we design custom ones with Business Central's agent tools, or write AL and Apex that call AI services, with the same review steps.",
  },
  {
    title: "AI across both systems",
    description:
      "An agent in Salesforce that can see order status, invoices and credit from Business Central, or a Business Central agent that knows what sales promised. This is where clean integration pays off.",
  },
  {
    title: "Readiness and data cleanup",
    description:
      "Agents are only as good as the item names, customer records and email habits they read. We fix the data first, so the pilot measures the agent and not the mess.",
  },
];

const steps = [
  {
    title: "Pick one process",
    description:
      "One job with a clear before and after, such as order entry from email or vendor invoice capture. We write down how it's done today and what good output looks like.",
  },
  {
    title: "Prepare data and permissions",
    description:
      "Clean the records the agent will read, give it its own role with only the permissions it needs, and agree who approves its work.",
  },
  {
    title: "Pilot with a person approving",
    description:
      "The agent drafts, someone on your team reviews. We track what they change and why, and tune instructions and data until the drafts need little editing.",
  },
  {
    title: "Widen, or stop",
    description:
      "If the numbers hold, extend it to more volume or a second process. If they don't, you've spent a pilot, not a rollout, and you know why.",
  },
];

const principles = [
  {
    title: "A person approves",
    body: "Agents draft and prepare. Someone accountable signs off before anything posts, ships or goes to a customer.",
  },
  {
    title: "Least access",
    body: "Each agent gets its own permission set, scoped to the documents it works on, and its actions are logged.",
  },
  {
    title: "Measured, not demoed",
    body: "We agree what to count before the pilot starts, such as drafts accepted unchanged or time per order, and report it plainly.",
  },
  {
    title: "Inside your tenants",
    body: "Built-in agents run in your Business Central and Salesforce environments, under each vendor's published data terms.",
  },
];

const faqs: Faq[] = [
  {
    q: "Do we need Business Central online?",
    a: "Yes. Microsoft makes Copilot and the agents available in Business Central online only. If you're on-premises, moving online usually comes first, and we can plan both together.",
  },
  {
    q: "Is our data used to train the AI models?",
    a: "Microsoft and Salesforce both publish terms saying customer data from these features isn't used to train their foundation models. We go through the specific terms for each feature you turn on, and which settings control it.",
  },
  {
    q: "What does it cost to run?",
    a: "Some AI features come with your existing licenses and others are billed by use. Before a pilot we estimate the running cost at your volumes, so the decision includes it.",
  },
  {
    q: "Where should we start?",
    a: "With the process that eats the most manual time and already has decent data, often order entry or vendor invoices. A working session with us is a good way to pick one.",
  },
];

export default function AIServicePage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "AI and agents" },
        ]}
      />
      <ServiceHero
        label="Copilot, Business Central agents, Agentforce"
        title={
          <>
            AI agents that take <span className="mark">real work</span> off your team.
          </>
        }
        intro="Both platforms now ship with AI agents. Getting value from them is consulting work: choosing the process, preparing the data, setting permissions, and keeping a person on the approval while it proves itself."
        facts={[
          ["Business Central", "Copilot, Sales Order Agent, Payables Agent, custom agents"],
          ["Salesforce", "Agentforce, Prompt Builder"],
          ["Starts with", "One process, piloted with a person approving"],
        ]}
        ctaText="Talk about a pilot"
      />

      <OfferingSection
        title="What we set up"
        intro="Built-in agents first, custom work only where they don't reach."
        items={offerings}
      />

      <ProcessSteps
        title="How an AI project runs"
        intro="Small, measured, and easy to stop."
        steps={steps}
      />

      <BenefitsBand title="Rules we keep for every agent" items={principles} />

      <FaqSection faqs={faqs} />

      <CTABanner
        title="Have a process that should run itself?"
        subtitle="Tell us what it is and what your data looks like. We'll say honestly whether an agent is the right tool yet."
        buttonText="Talk about a pilot"
        buttonHref="/contact"
      />
    </>
  );
}
