import type { Metadata } from "next";
import SupportContent from "./SupportContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Support & Managed Services",
  description:
    "Ongoing ERP and CRM support, system monitoring, health checks, training, and managed services. Tiered plans for every budget.",
  keywords: ["managed ERP services", "Business Central support", "Salesforce support", "ERP maintenance", "ongoing ERP support"],
  alternates: { canonical: "https://erpbizapps.com/services/support" },
};

export default function SupportPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Support & Managed Services" },
      ]} />
      <SupportContent />
    </>
  );
}
