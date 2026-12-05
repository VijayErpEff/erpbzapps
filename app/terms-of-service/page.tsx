import type { Metadata } from "next";
import Link from "next/link";
import { DocBody, DocHeader, type TocItem } from "../help/_doc/Doc";
import { CONTACT_ADDRESS, CONTACT_EMAIL, SITE_LEGAL_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms for using the ERP Business Apps, LLC website.",
  alternates: { canonical: "https://erpbizapps.com/terms-of-service" },
};

const toc: TocItem[] = [
  { id: "scope", label: "What these terms cover" },
  { id: "services", label: "Consulting services" },
  { id: "apps", label: "Our apps" },
  { id: "use", label: "Using the site" },
  { id: "content", label: "Content and trademarks" },
  { id: "disclaimer", label: "No warranty" },
  { id: "liability", label: "Limitation of liability" },
  { id: "law", label: "Governing law" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function TermsOfServicePage() {
  return (
    <>
      <DocHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms of service" }]}
        title="Terms of service"
        intro={<p>The rules for using erpbizapps.com.</p>}
        meta={[{ label: "Last updated", value: "December 5, 2026" }]}
      />
      <DocBody toc={toc}>
        <h2 id="scope">What these terms cover</h2>
        <p>
          These terms apply to your use of this website, operated by {SITE_LEGAL_NAME} (&ldquo;we&rdquo;). By using the
          site you agree to them. If you don&apos;t, please don&apos;t use the site.
        </p>

        <h2 id="services">Consulting services</h2>
        <p>
          We provide implementation, customization, integration and support services for Microsoft Dynamics 365
          Business Central and Salesforce. Each engagement is governed by its own statement of work or services
          agreement. Nothing on this site is an offer to provide services on particular terms.
        </p>

        <h2 id="apps">Our apps</h2>
        <p>
          Our Business Central apps are licensed under the <Link href="/eula">End User License Agreement</Link>, not
          these terms. Guides on this site describe how the apps work and may change as the apps are updated.
        </p>

        <h2 id="use">Using the site</h2>
        <p>Use the site lawfully. In particular, don&apos;t:</p>
        <ul>
          <li>interfere with or overload the site or the services behind it;</li>
          <li>try to get access to anything that isn&apos;t publicly offered;</li>
          <li>send malicious code, spam or automated submissions through the contact form;</li>
          <li>infringe anyone else&apos;s rights.</li>
        </ul>

        <h2 id="content">Content and trademarks</h2>
        <p>
          The text, graphics and code of this site belong to us or our licensors. You may read, share links to, and
          print pages for your own use; anything else needs our written permission.
        </p>
        <p>
          Microsoft, Dynamics 365 and Business Central are trademarks of the Microsoft group of companies. Salesforce is
          a trademark of Salesforce, Inc. We use these names only to describe the products our services and apps work
          with; we are not affiliated with or endorsed by either company.
        </p>

        <h2 id="disclaimer">No warranty</h2>
        <p>
          Information on the site is general and provided &ldquo;as is&rdquo;. Business Central and Salesforce change
          often, so check details against your own environment and current Microsoft and Salesforce documentation before
          relying on them.
        </p>

        <h2 id="liability">Limitation of liability</h2>
        <p>
          To the extent the law allows, we are not liable for indirect, incidental, special or consequential damages
          arising from your use of the site. Liability under a services engagement or app license is governed by that
          agreement.
        </p>

        <h2 id="law">Governing law</h2>
        <p>
          These terms are governed by the laws of the State of Florida, without regard to its conflict of laws rules.
          Disputes go to the courts located in Pinellas County, Florida.
        </p>

        <h2 id="changes">Changes</h2>
        <p>We may update these terms. The current version and its date are always on this page.</p>

        <h2 id="contact">Contact</h2>
        <p>
          <strong>{SITE_LEGAL_NAME}</strong>
          <br />
          {CONTACT_ADDRESS}
          <br />
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </DocBody>
    </>
  );
}
