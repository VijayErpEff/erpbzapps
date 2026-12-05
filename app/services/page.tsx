import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business Central and Salesforce implementation, integration, custom development and managed support for small and mid-size companies.",
  keywords: ["ERP services", "CRM services", "Business Central implementation", "Salesforce consulting", "custom ERP development", "integration services"],
  alternates: { canonical: "https://erpbizapps.com/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Services" },
      ]} />
      <ServicesContent />
    </>
  );
}
