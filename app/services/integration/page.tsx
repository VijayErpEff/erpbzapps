import type { Metadata } from "next";
import IntegrationContent from "./IntegrationContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Integration Services",
  description:
    "Connect your ERP, CRM, e-commerce, and other business systems. Business Central, Salesforce, Shopify, HubSpot, and custom API integrations.",
  keywords: ["ERP CRM integration", "system integration services", "API integration", "Business Central Salesforce integration", "data migration"],
  alternates: { canonical: "https://erpbizapps.com/services/integration" },
};

export default function IntegrationPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Integration Services" },
      ]} />
      <IntegrationContent />
    </>
  );
}
