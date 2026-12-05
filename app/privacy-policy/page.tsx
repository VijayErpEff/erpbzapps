import type { Metadata } from "next";
import Link from "next/link";
import { DocBody, DocHeader, type TocItem } from "../help/_doc/Doc";
import { CONTACT_ADDRESS, PRIVACY_EMAIL, SITE_LEGAL_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How ERP Business Apps, LLC handles information from this website, the contact form, and our Business Central apps.",
  alternates: { canonical: "https://erpbizapps.com/privacy-policy" },
};

const toc: TocItem[] = [
  { id: "summary", label: "In short" },
  { id: "website", label: "This website" },
  { id: "contact-form", label: "The contact form and email" },
  { id: "apps", label: "Our Business Central apps" },
  { id: "telemetry", label: "App telemetry" },
  { id: "sharing", label: "Who we share with" },
  { id: "retention", label: "How long we keep it" },
  { id: "security", label: "Security" },
  { id: "rights", label: "Your rights" },
  { id: "children", label: "Children" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <DocHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
        title="Privacy policy"
        intro={
          <p>
            What {SITE_LEGAL_NAME} collects through this website and our Business Central apps, what we do with it, and
            how to reach us about it.
          </p>
        }
        meta={[{ label: "Last updated", value: "December 5, 2026" }]}
      />
      <DocBody toc={toc}>
        <h2 id="summary">In short</h2>
        <ul>
          <li>This website doesn&apos;t use cookies, analytics or advertising trackers.</li>
          <li>If you use the contact form, what you write reaches us as an email and is used to reply to you.</li>
          <li>Our apps keep your business data inside your own Business Central and Salesforce tenants. We don&apos;t receive it.</li>
          <li>We don&apos;t sell personal information.</li>
        </ul>

        <h2 id="website">This website</h2>
        <p>
          The site sets no cookies and runs no analytics, advertising or session-recording scripts. Like any web server,
          our hosting provider (Netlify) processes technical data such as your IP address, browser type and the pages
          requested, to deliver the site and protect it from abuse. Those server logs are kept by the host for a
          limited time and are not used by us to identify visitors.
        </p>

        <h2 id="contact-form">The contact form and email</h2>
        <p>
          When you send the contact form, we receive your name, email address, and anything else you choose to give:
          phone number, company, the service you&apos;re interested in and your message. The form sends this to our
          mailbox as an email through Microsoft 365 (Microsoft Graph), and sends you a confirmation from the same
          mailbox. The same applies when you email us directly.
        </p>
        <p>
          We use it to answer you and, if we end up working together, to run that engagement. We don&apos;t add you to a
          mailing list. The legal basis, where one is required, is our legitimate interest in replying to a request you
          made, or steps you asked us to take before entering into a contract.
        </p>

        <h2 id="apps">Our Business Central apps</h2>
        <p>
          ERP Prepayments and Salesforce Integration run inside your Microsoft Dynamics 365 Business Central
          environment. The business data they work with (customers, vendors, orders, invoices, ledger entries,
          Salesforce records and files) is stored in your Business Central tenant and, for Salesforce Integration, sent
          directly between your Business Central and Salesforce tenants using credentials you configure. It is not sent
          to us, and we can&apos;t see it. For that data, your organization is the controller and Microsoft and
          Salesforce are its processors under your agreements with them.
        </p>
        <p>
          The apps include features to help you meet your own obligations, such as permission sets, audit logs with
          retention periods, and (in ERP Prepayments) data classification and tools to export or anonymize data of a
          customer or vendor.
        </p>

        <h2 id="telemetry">App telemetry</h2>
        <p>
          When telemetry is enabled, the apps send operational events to Azure Application Insights, a Microsoft
          service, so we can detect errors and support you. These events contain technical information such as event
          IDs, error codes, the app and Business Central versions, and your tenant and environment identifiers. They
          don&apos;t contain your business records. ERP Prepayments has a setting, <em>Log Document Identifiers in
          Telemetry</em>, to leave customer and vendor numbers out of telemetry entirely.
        </p>
        <p>
          Business Central also sends its own telemetry to Microsoft and, if you configure it, to your own Application
          Insights resource. That is governed by Microsoft&apos;s terms and your settings.
        </p>

        <h2 id="sharing">Who we share with</h2>
        <p>We share personal information only with service providers that process it for us:</p>
        <ul>
          <li><strong>Microsoft</strong>: Microsoft 365 email, and Azure Application Insights for app telemetry.</li>
          <li><strong>Netlify</strong>: website hosting.</li>
        </ul>
        <p>
          We may also disclose information if the law requires it, or to protect our rights in a dispute. We don&apos;t
          sell or rent personal information, and we don&apos;t share it for advertising.
        </p>

        <h2 id="retention">How long we keep it</h2>
        <ul>
          <li>Contact form messages and email: as long as needed to handle your request, and up to three years after our last exchange unless we start working together.</li>
          <li>Client correspondence and records: for the length of the engagement and as long as tax and legal rules require afterward.</li>
          <li>App telemetry: up to 90 days.</li>
        </ul>

        <h2 id="security">Security</h2>
        <p>
          The site is served only over HTTPS. Email and telemetry are stored in Microsoft services with access limited
          to our staff. No method of transmission or storage is perfectly secure, but
          we take reasonable measures for the information we hold.
        </p>

        <h2 id="rights">Your rights</h2>
        <p>
          You can ask us to show you the personal information we hold about you, correct it, delete it, or stop using it
          for a particular purpose. Depending on where you live (for example California, Canada, or the EU and UK), you
          may have further rights under local law, including the right to complain to a data protection authority. Write
          to <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>; we answer within 30 days. For business data inside
          your Business Central or Salesforce tenant, contact your organization&apos;s administrator.
        </p>

        <h2 id="children">Children</h2>
        <p>Our site and apps are for businesses and are not directed to anyone under 16.</p>

        <h2 id="changes">Changes</h2>
        <p>
          When we change this policy we update the date at the top of this page. If a change affects how we use
          information you already gave us, we&apos;ll tell you before it applies.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          <strong>{SITE_LEGAL_NAME}</strong>
          <br />
          {CONTACT_ADDRESS}
          <br />
          <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>
        </p>
        <p>
          License terms for the apps are in the <Link href="/eula">End User License Agreement</Link>; terms for this
          website are in the <Link href="/terms-of-service">terms of service</Link>.
        </p>
      </DocBody>
    </>
  );
}
