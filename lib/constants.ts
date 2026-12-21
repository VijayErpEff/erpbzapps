export const SITE_NAME = "ERP Biz Apps";
export const SITE_LEGAL_NAME = "ERP Business Apps, LLC";
export const SITE_TAGLINE = "Business Central and Salesforce consulting from Middletown, Delaware.";
export const SITE_DESCRIPTION =
  "ERP Biz Apps implements and supports Microsoft Dynamics 365 Business Central and Salesforce for distributors, manufacturers and food companies, connects the two, and builds Business Central apps.";

export const CONTACT_EMAIL = "info@erpbizapps.com";
export const CONTACT_PHONE = "(571) 439-6243";
export const CONTACT_PHONE_E164 = "+15714396243";
export const SUPPORT_EMAIL = "support@erpbizapps.com";
export const PRIVACY_EMAIL = "privacy@erpbizapps.com";
export const CONTACT_LOCATION = "Middletown, Delaware. Working with clients across the US and Canada.";
export const CONTACT_ADDRESS = "352 Dillon Cir, Middletown, DE 19709";
/* One call to action, used everywhere. */
export const CTA_LABEL = "Book a 30-minute call";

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
  { label: "Copilot and agents", href: "/services/ai" },
  { label: "Custom development", href: "/services/custom-development" },
  { label: "Integration", href: "/services/integration" },
  { label: "Support", href: "/services/support" },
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
] as const;

export const SERVICE_INTERESTS = [
  "Business Central: new implementation",
  "Business Central: moving from GP, NAV or QuickBooks",
  "Business Central: fixing or extending what we have",
  "Salesforce, or connecting it to Business Central",
  "Copilot, agents or Agentforce",
  "Support after go-live",
  "ERP Prepayments app",
  "Salesforce Integration app",
  "Not sure yet",
] as const;
