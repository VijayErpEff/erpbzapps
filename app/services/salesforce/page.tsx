import type { Metadata } from "next";
import SalesforceContent from "./SalesforceContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Salesforce Solutions",
  description:
    "Salesforce CRM implementation, customization, and integration for small and mid-size businesses. Sales Cloud, Service Cloud, and more.",
  keywords: [
    "Salesforce implementation",
    "Salesforce consulting",
    "Salesforce for small business",
    "CRM implementation",
    "Salesforce customization",
    "Salesforce implementation cost",
    "Salesforce CRM consulting",
    "Salesforce consultant Florida",
    "CRM for SMB",
    "Salesforce Sales Cloud implementation",
  ],
  alternates: { canonical: "https://erpbizapps.com/services/salesforce" },
  openGraph: {
    title: "Salesforce CRM Solutions for Small Business | ERP Biz Apps",
    description: "Salesforce implementation, customization, data cleanup and Business Central integration for small and mid-size businesses.",
    type: "website",
    url: "https://erpbizapps.com/services/salesforce",
  },
};

export default function SalesforcePage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Salesforce Solutions" },
      ]} />
      <SalesforceContent />
    </>
  );
}
