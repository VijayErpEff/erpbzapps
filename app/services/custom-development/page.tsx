import type { Metadata } from "next";
import CustomDevContent from "./CustomDevContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Custom Application Development",
  description:
    "Custom web and mobile application development for businesses with unique needs. Built around your processes, not the other way around.",
  keywords: ["custom ERP development", "custom business applications", "bespoke software development", "tailored ERP solutions"],
  alternates: { canonical: "https://erpbizapps.com/services/custom-development" },
};

export default function CustomDevelopmentPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Custom Development" },
      ]} />
      <CustomDevContent />
    </>
  );
}
