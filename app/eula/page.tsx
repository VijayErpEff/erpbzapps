import type { Metadata } from "next";
import Link from "next/link";
import { DocBody, DocHeader, Note, type TocItem } from "../help/_doc/Doc";
import { CONTACT_ADDRESS, SITE_LEGAL_NAME, SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "End User License Agreement",
  description:
    "License terms for ERP Business Apps, LLC apps for Microsoft Dynamics 365 Business Central, including ERP Prepayments and Salesforce Integration.",
  alternates: { canonical: "https://erpbizapps.com/eula" },
};

const toc: TocItem[] = [
  { id: "agreement", label: "This agreement" },
  { id: "license", label: "Your license" },
  { id: "subscriptions", label: "Trials and subscriptions" },
  { id: "restrictions", label: "What you may not do" },
  { id: "data", label: "Your data" },
  { id: "third-party", label: "Microsoft and Salesforce services" },
  { id: "support", label: "Support and updates" },
  { id: "ownership", label: "Ownership" },
  { id: "warranty", label: "Warranty disclaimer" },
  { id: "liability", label: "Limitation of liability" },
  { id: "termination", label: "Termination" },
  { id: "law", label: "Governing law" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function EulaPage() {
  return (
    <>
      <DocHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "App license (EULA)" }]}
        title="End User License Agreement"
        intro={
          <p>
            The terms for using our Business Central apps: ERP Prepayments, Salesforce Integration, and any other app we
            publish for Microsoft Dynamics 365 Business Central.
          </p>
        }
        meta={[
          { label: "Effective", value: "December 2026" },
          { label: "Publisher", value: SITE_LEGAL_NAME },
        ]}
      />
      <DocBody toc={toc}>
        <Note title="Effective as of December 2026">
          <p>This version applies to every installation from December 2026 onward.</p>
        </Note>

        <h2 id="agreement">This agreement</h2>
        <p>
          This End User License Agreement (&ldquo;Agreement&rdquo;) is between {SITE_LEGAL_NAME} (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) and the organization that installs or uses one of our apps (&ldquo;you&rdquo;). By installing
          or using an app, you accept this Agreement on behalf of your organization and confirm you are authorized to do
          so. If you don&apos;t accept it, don&apos;t install or use the app.
        </p>
        <p>
          &ldquo;App&rdquo; means our extension for Microsoft Dynamics 365 Business Central, including its updates and
          documentation, however obtained: through Microsoft AppSource, from us directly, or installed by a partner.
        </p>

        <h2 id="license">Your license</h2>
        <p>
          We grant you a non-exclusive, non-transferable, non-sublicensable license to install and use the app in the
          Business Central environments (production and sandbox) of your Microsoft Entra tenant, for your internal
          business purposes, for as long as your trial or subscription is active.
        </p>
        <p>
          Your users may use the app under the Business Central licenses you hold. Any user limits or editions shown on
          the app&apos;s listing or in your order apply.
        </p>

        <h2 id="subscriptions">Trials and subscriptions</h2>
        <p>
          We may offer a free trial for a limited period. Paid use is billed by subscription under the price and term
          shown on the app&apos;s Microsoft AppSource listing or in a written order with us. Where Microsoft handles the
          transaction, Microsoft&apos;s commercial marketplace terms also apply to billing, renewal and cancellation. Fees
          paid are non-refundable except where the listing, the marketplace terms or the law say otherwise.
        </p>

        <h2 id="restrictions">What you may not do</h2>
        <ul>
          <li>Copy, modify, decompile or reverse engineer the app, except as the law expressly allows despite this restriction.</li>
          <li>Rent, lease, resell, sublicense or provide the app to third parties as a service, other than to your own affiliates under this Agreement.</li>
          <li>Remove or work around license checks, permission sets or technical limits in the app.</li>
          <li>Use the app to break the law or anyone else&apos;s rights, or to build a competing product.</li>
        </ul>
        <p>
          Extending the app through the integration events and APIs it publishes is permitted; that is what they are for.
        </p>

        <h2 id="data">Your data</h2>
        <p>
          The app stores and processes your business data inside your own Business Central environment, and, for
          Salesforce Integration, sends it directly between your Business Central and Salesforce tenants. We don&apos;t
          receive, host or own that data. You are responsible for the data, for the accounts and credentials you
          configure, and for your backups.
        </p>
        <p>
          When telemetry is enabled, the app sends operational information (event IDs, error codes, app version,
          tenant ID) to us through Azure Application Insights so we can support and improve it. It doesn&apos;t include
          your business records. See our <Link href="/privacy-policy">privacy policy</Link>.
        </p>

        <h2 id="third-party">Microsoft and Salesforce services</h2>
        <p>
          The app runs on Microsoft Dynamics 365 Business Central and, where relevant, connects to Salesforce. Those
          services are provided by Microsoft and Salesforce under your agreements with them, not by us. We aren&apos;t
          responsible for their availability, changes or limits (for example Salesforce API limits), though we will
          work to keep the app compatible with supported versions.
        </p>

        <h2 id="support">Support and updates</h2>
        <p>
          While your trial or subscription is active, support is available by email at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> on business days, and we aim to reply within one
          business day. We release updates to fix issues and keep pace with Business Central releases. Updates are
          covered by this Agreement.
        </p>

        <h2 id="ownership">Ownership</h2>
        <p>
          The app is licensed, not sold. We and our licensors keep all rights, title and interest in it. Feedback you give
          us may be used without obligation to you.
        </p>

        <h2 id="warranty">Warranty disclaimer</h2>
        <p>
          To the extent the law allows, the app is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without
          warranties of any kind, express or implied, including merchantability, fitness for a particular purpose and
          non-infringement. We don&apos;t warrant that the app is error-free or uninterrupted. Test the app and your
          configuration in a sandbox before using it in production, and review postings and synced data as part of your
          normal controls.
        </p>

        <h2 id="liability">Limitation of liability</h2>
        <p>
          To the extent the law allows, neither party is liable for indirect, incidental, special, consequential or
          punitive damages, or for lost profits, revenue or data, even if advised of the possibility. Our total liability
          arising from the app or this Agreement is limited to the fees you paid us for the app in the twelve months
          before the claim, or USD 100 if you paid nothing.
        </p>

        <h2 id="termination">Termination</h2>
        <p>
          This Agreement ends when your trial or subscription ends, or if you materially breach it and don&apos;t cure
          the breach within 30 days of notice. When it ends, stop using the app and uninstall it. Your data stays in your
          Business Central environment; uninstalling without deleting data keeps the app&apos;s tables available if you
          reinstall. Sections on restrictions, ownership, warranty, liability and governing law survive termination.
        </p>

        <h2 id="law">Governing law</h2>
        <p>
          This Agreement is governed by the laws of the State of Florida, United States, without regard to its conflict
          of laws rules. Disputes go to the state or federal courts located in Pinellas County, Florida, and both
          parties consent to their jurisdiction.
        </p>

        <h2 id="changes">Changes</h2>
        <p>
          We may update this Agreement. The current version is always on this page with its effective date. Material
          changes apply from your next renewal, or 30 days after we post them, whichever comes first.
        </p>

        <h2 id="contact">Contact</h2>
        <p>
          <strong>{SITE_LEGAL_NAME}</strong>
          <br />
          {CONTACT_ADDRESS}
          <br />
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </DocBody>
    </>
  );
}
