import type { Metadata } from "next";
import ContactContent from "./ContactContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ERP Biz Apps about Business Central, Salesforce or a custom project. Email info@erpbizapps.com or call (571) 439-6243. We reply within one business day.",
  keywords: ["contact ERP Biz Apps", "ERP consultation", "free ERP consultation", "Business Central quote", "Salesforce quote"],
  alternates: { canonical: "https://erpbizapps.com/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Contact" },
      ]} />
      <ContactContent />
    </>
  );
}
