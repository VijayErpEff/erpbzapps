import type { Metadata } from "next";
import BusinessCentralContent from "./BusinessCentralContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Microsoft Dynamics 365 Business Central Implementation & Consulting",
  description:
    "Business Central implementation, migration from QuickBooks, Sage, NAV or GP, AL customization and support for small and mid-size businesses. Fixed price per phase.",
  keywords: [
    "Business Central implementation",
    "Business Central consulting",
    "Business Central for small business",
    "Microsoft Dynamics 365 Business Central consultant",
    "Business Central migration",
    "Business Central customization",
    "ERP for small business",
    "Business Central implementation services",
    "Business Central vs QuickBooks",
    "Business Central cost",
    "Business Central for manufacturing",
    "Business Central for distribution",
    "Dynamics 365 consulting",
    "Business Central Florida",
  ],
  alternates: { canonical: "https://erpbizapps.com/services/business-central" },
  openGraph: {
    title: "Business Central Implementation & Consulting | ERP Biz Apps",
    description: "Business Central implementation, migration and customization for small and mid-size businesses, priced per phase.",
    type: "website",
    url: "https://erpbizapps.com/services/business-central",
  },
};

export default function BusinessCentralPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Business Central" },
      ]} />
      <BusinessCentralContent />
    </>
  );
}
