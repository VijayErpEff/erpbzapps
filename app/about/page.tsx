import type { Metadata } from "next";
import AboutContent from "./AboutContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "About",
  description:
    "ERP Business Apps, LLC is a Dunedin, Florida team that implements and supports Business Central and Salesforce for small and mid-size companies, and builds Business Central apps.",
  keywords: ["ERP consulting company", "about ERP Biz Apps", "Business Central consultants", "Salesforce consultants", "SMB technology consulting"],
  alternates: { canonical: "https://erpbizapps.com/about" },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "About" },
      ]} />
      <AboutContent />
    </>
  );
}
