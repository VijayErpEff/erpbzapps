import type { Metadata } from "next";
import WhyChooseUsContent from "./WhyChooseUsContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "How ERP Biz Apps works with small and mid-size companies on Business Central and Salesforce: one team for both platforms, written scope, documentation and support after go-live.",
  keywords: [
    "Business Central consultant",
    "Salesforce consultant for small business",
    "ERP implementation services",
    "ERP consultant for small business",
  ],
  alternates: { canonical: "https://erpbizapps.com/why-choose-us" },
};

export default function WhyChooseUsPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "How we work" },
      ]} />
      <WhyChooseUsContent />
    </>
  );
}
