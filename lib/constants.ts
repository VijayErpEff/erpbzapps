export const SITE_NAME = "ERP Biz Apps";
export const SITE_LEGAL_NAME = "ERP Business Apps, LLC";
export const SITE_TAGLINE = "Business Central and Salesforce consulting, and the AI now built into both.";
export const SITE_DESCRIPTION =
  "ERP Biz Apps is a consulting team for Microsoft Dynamics 365 Business Central and Salesforce. We implement and fix both, connect them, and put their AI to work: Copilot and agents in Business Central, Agentforce in Salesforce, and custom agents on your own data.";

export const CONTACT_EMAIL = "info@erpbizapps.com";
export const CONTACT_PHONE = "(571) 439-6243";
export const CONTACT_PHONE_E164 = "+15714396243";
export const SUPPORT_EMAIL = "support@erpbizapps.com";
export const PRIVACY_EMAIL = "privacy@erpbizapps.com";
export const CONTACT_LOCATION = "Dunedin, Florida. Working with clients across the US and Canada.";
export const CONTACT_ADDRESS = "1497 Main Street #315, Dunedin, FL 34698";
export const BUSINESS_HOURS = "Monday to Friday, 9:00 AM to 6:00 PM Eastern";

export const PRODUCTS = [
  {
    slug: "prepayments",
    name: "ERP Prepayments",
    href: "/products/prepayments",
    helpHref: "/help/prepayments",
    brief: "Customer and vendor prepayments in Business Central, from invoice to final application.",
  },
  {
    slug: "salesforce-integration",
    name: "Salesforce Integration",
    href: "/products/salesforce-integration",
    helpHref: "/help/salesforce-integration",
    brief: "Two-way sync between Business Central and Salesforce: records, documents and files.",
  },
] as const;

export const SERVICE_LINKS = [
  { label: "Business Central", href: "/services/business-central" },
  { label: "Salesforce", href: "/services/salesforce" },
  { label: "AI and agents", href: "/services/ai" },
  { label: "Custom development", href: "/services/custom-development" },
  { label: "Integration", href: "/services/integration" },
  { label: "Support & managed services", href: "/services/support" },
] as const;

export const NAV_LINKS = [
  { label: "Services", href: "/services", children: SERVICE_LINKS },
  {
    label: "Products",
    href: "/products",
    children: PRODUCTS.map((p) => ({ label: p.name, href: p.href })),
  },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
] as const;

export const SERVICE_INTERESTS = [
  "Microsoft Dynamics 365 Business Central",
  "Salesforce Solutions",
  "AI: Copilot, agents and Agentforce",
  "Custom Application Development",
  "Integration Services",
  "Support & Managed Services",
  "ERP Prepayments app",
  "Salesforce Integration app",
  "Not sure — need guidance",
] as const;
