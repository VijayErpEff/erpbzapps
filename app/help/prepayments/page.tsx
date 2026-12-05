import type { Metadata } from "next";
import Link from "next/link";
import { DocBody, DocHeader, Note, type TocItem } from "../_doc/Doc";
import { SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "ERP Prepayments help: setup and user guide",
  description:
    "Set up and use ERP Prepayments for Business Central: configuration, permission sets, customer and vendor prepayment flows, partial invoice application, unpaid holds, reports and troubleshooting.",
  alternates: { canonical: "https://erpbizapps.com/help/prepayments" },
};

const toc: TocItem[] = [
  { id: "concepts", label: "Concepts" },
  { id: "install", label: "Install" },
  { id: "configuration", label: "Configuration" },
  { id: "sales-tax", label: "Sales tax on prepayment lines" },
  { id: "permissions", label: "Permission sets" },
  { id: "ar-flow", label: "Customer prepayments (AR)" },
  { id: "ap-flow", label: "Vendor prepayments (AP)" },
  { id: "reversing", label: "Reversing a prepayment" },
  { id: "pipa", label: "Partial invoice application (PIPA)" },
  { id: "holds", label: "If Unpaid Hold" },
  { id: "payment-terms", label: "Defaults from Payment Terms" },
  { id: "currency", label: "Multi-currency" },
  { id: "reports", label: "Reports and role centers" },
  { id: "audit", label: "Audit log and retention" },
  { id: "extending", label: "Extending the app" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "support", label: "Getting support" },
];

const Step = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <li className="grid grid-cols-[2rem_1fr] gap-3 py-3 border-b border-line list-none !ml-0">
    <span className="font-display font-extrabold text-brand-600 tabular" aria-hidden="true">
      {n}
    </span>
    <div>{children}</div>
  </li>
);

export default function PrepaymentsHelpPage() {
  return (
    <>
      <DocHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Help", href: "/help" },
          { label: "ERP Prepayments" },
        ]}
        title="ERP Prepayments: setup and user guide"
        intro={
          <p>
            Everything a finance team needs to configure ERP Prepayments and run customer and vendor prepayments in
            Business Central, from the first prepayment invoice to the final deduction. Looking for what the app does?
            See the <Link className="text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700" href="/products/prepayments">product page</Link>.
          </p>
        }
        meta={[
          { label: "Applies to", value: "Business Central online, version 26 and later" },
          { label: "Markets", value: "United States, Canada" },
          { label: "Audience", value: "Finance admins, AR and AP clerks" },
        ]}
      />

      <DocBody toc={toc}>
        <h2 id="concepts">Concepts</h2>
        <p>The terms used throughout the app and this guide:</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Term</th>
              <th scope="col">Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Prepayment invoice</strong></td>
              <td>An invoice posted before goods or services are delivered, for a customer or vendor advance. It sits on the prepayment G/L account until it is applied to a final invoice.</td>
            </tr>
            <tr>
              <td><strong>Prepayment credit memo</strong></td>
              <td>Reverses a posted prepayment invoice.</td>
            </tr>
            <tr>
              <td><strong>Final invoice</strong></td>
              <td>The regular invoice posted on shipment or receipt. The prepayment is deducted from it as a negative G/L line.</td>
            </tr>
            <tr>
              <td><strong>PIPA</strong></td>
              <td>Partial Invoice Prepayment Application. Spreads the prepayment deduction across several partial invoices instead of taking it all from the first.</td>
            </tr>
            <tr>
              <td><strong>If Unpaid Hold</strong></td>
              <td>What the app blocks while a prepayment invoice is unpaid: nothing, shipment, release, or all posting.</td>
            </tr>
            <tr>
              <td><strong>Source Type / Source No.</strong></td>
              <td>The prepayment ledger covers both sides: Source Type is Customer (AR) or Vendor (AP).</td>
            </tr>
            <tr>
              <td><strong>Compress Prepayment</strong></td>
              <td>When on, a multi-line order produces one G/L line on the prepayment invoice instead of one per order line.</td>
            </tr>
          </tbody>
        </table>

        <h2 id="install">Install</h2>
        <ol>
          <li>Open <strong>Extension Management</strong>, choose <strong>Manage</strong>, then <strong>Extension Marketplace</strong>, and find <strong>ERP Prepayments</strong>.</li>
          <li>Choose <strong>Install</strong>, accept the license terms, and wait for the install to finish.</li>
          <li>Search for <strong>ERP Prepayment Configuration</strong> and open it. If the page opens with its FastTabs, the install is complete.</li>
        </ol>
        <p>The install creates the <code>ERPPREPAY/DEFAULT</code> general journal template and batch used by the app&apos;s postings, and a configuration record with these defaults:</p>
        <table>
          <tbody>
            <tr><td>Enable Prepayments</td><td>Yes</td></tr>
            <tr><td>Enable AR Prepayments</td><td>Yes</td></tr>
            <tr><td>Enable AP Prepayments</td><td>No (turn on after AP setup)</td></tr>
            <tr><td>Default If Unpaid Hold</td><td>Document Release</td></tr>
            <tr><td>Compress Prepayment</td><td>Yes</td></tr>
            <tr><td>Enable Audit Logging</td><td>Yes, 365 days retention</td></tr>
          </tbody>
        </table>

        <h2 id="configuration">Configuration</h2>
        <p>
          All settings live on the single-record <strong>ERP Prepayment Configuration</strong> page. Set it up in a
          sandbox company first and run one order end to end before switching it on in production.
        </p>

        <h3>General</h3>
        <ul>
          <li><strong>Enable Prepayments</strong>: master switch. Off means both sides are inactive.</li>
          <li><strong>Disable Std. Prepayments</strong>: blocks the standard Business Central <em>Prepayment %</em> fields, so users can only use the ERP fields.</li>
          <li><strong>Default If Unpaid Hold</strong>: the hold applied to new sales orders. See <a href="#holds">If Unpaid Hold</a>.</li>
          <li><strong>Min. Prepayment Amount</strong> and <strong>Max. Prepayment %</strong>: limits checked when a prepayment invoice is created.</li>
          <li><strong>Prepmt. Approval Required</strong> and <strong>Prepayment Approval Limit</strong>: prepayment invoices above the limit go through an approval workflow.</li>
        </ul>

        <h3>G/L Setup and Number Series</h3>
        <ul>
          <li><strong>Prepayment G/L Account No.</strong>: the AR balancing account, usually a liability such as 2300 Customer Prepayments. Create it in the chart of accounts first.</li>
          <li><strong>Posted Prepmt. Inv. Nos.</strong> and <strong>Posted Prepmt. Cr. Memo Nos.</strong>: number series for AR prepayment documents.</li>
        </ul>

        <h3>AR Setup and AP Setup</h3>
        <ul>
          <li><strong>Enable AR Prepayments</strong> requires the Prepayment G/L Account. <strong>Enable AP Prepayments</strong> requires the <strong>AP Prepayment G/L Account No.</strong> (typically an asset or holding account).</li>
          <li>AP has its own <strong>AP Default If Unpaid Hold</strong>, <strong>AP Posted Prepmt. Inv. Nos.</strong>, <strong>AP Posted Prepmt. Cr.Memo Nos.</strong> and <strong>Vendor Payment Terms Code</strong>. The two sides are configured independently.</li>
        </ul>

        <h3>Advanced</h3>
        <ul>
          <li><strong>Compress Prepayment</strong>: one G/L line per prepayment invoice (recommended). Turn off for one line per source order line.</li>
          <li><strong>Enable Multi-Currency</strong>: foreign-currency prepayments with exchange gains and losses on application.</li>
          <li><strong>Default Deferral Template</strong>: applied to prepayment lines when you recognize revenue or expense over time.</li>
          <li><strong>Enable Workflow Integration</strong>: raises the app&apos;s workflow events when prepayment invoices are created, for use with an approval workflow.</li>
          <li><strong>Enable Power BI Export</strong>: exposes the API pages for a Power BI dataset.</li>
          <li><strong>Application Insights Key</strong>: optional connection string for your own telemetry resource.</li>
        </ul>

        <h3>Audit &amp; Logging and Background Posting</h3>
        <ul>
          <li><strong>Enable Audit Logging</strong> and <strong>Retain Audit Days</strong>: see <a href="#audit">Audit log and retention</a>.</li>
          <li><strong>Enable Background Posting</strong>, <strong>Background Posting Category</strong>, <strong>Max Background Retry</strong>: a recurring job queue entry for background posting and archiving.</li>
        </ul>

        <h2 id="sales-tax">Sales tax on prepayment lines</h2>
        <p>
          Every line the app creates (prepayment invoice and credit memo lines, and the deduction line on the final
          invoice) takes its <strong>Tax Area Code</strong> from the document header and its <strong>Tax Group Code</strong> from
          the prepayment G/L account. <strong>Tax Liable</strong> is always off, so Business Central never calculates tax
          on a prepayment.
        </p>
        <ol>
          <li>On the <strong>Prepayment G/L Account</strong> card, set <strong>Tax Group Code</strong> to a tax-exempt group. Do the same on the AP prepayment account if you use a separate one.</li>
          <li>If you use an external tax app (Avalara, Vertex, CereTax and similar), map that tax group to a non-taxable code in the tax app, so it neither taxes the prepayment nor reduces tax on the goods when the deduction posts.</li>
        </ol>

        <h2 id="permissions">Permission sets</h2>
        <table>
          <thead>
            <tr><th scope="col">Permission set</th><th scope="col">For</th></tr>
          </thead>
          <tbody>
            <tr><td><code>ERP-PREPAY-MGMT</code></td><td>Administrators: full access</td></tr>
            <tr><td><code>ERP-PREPAY-SETUP</code></td><td>Setup administrators: configuration only</td></tr>
            <tr><td><code>ERP-PREPAY-PROC</code></td><td>AR and AP clerks: create and post prepayments, no setup changes</td></tr>
            <tr><td><code>ERP-PREPAY-READ</code></td><td>View-only access to AR objects</td></tr>
            <tr><td><code>ERP-PREPAY-AP-READ</code></td><td>View-only access to AP objects</td></tr>
          </tbody>
        </table>
        <p>Suggested combinations:</p>
        <table>
          <thead>
            <tr><th scope="col">Role</th><th scope="col">Assign</th></tr>
          </thead>
          <tbody>
            <tr><td>Setup admin</td><td><code>ERP-PREPAY-MGMT</code> + <code>ERP-PREPAY-SETUP</code></td></tr>
            <tr><td>AR clerk</td><td><code>ERP-PREPAY-PROC</code> + <code>ERP-PREPAY-READ</code></td></tr>
            <tr><td>AP clerk</td><td><code>ERP-PREPAY-PROC</code> + <code>ERP-PREPAY-AP-READ</code></td></tr>
            <tr><td>Auditor</td><td><code>ERP-PREPAY-READ</code> + <code>ERP-PREPAY-AP-READ</code></td></tr>
          </tbody>
        </table>

        <h2 id="ar-flow">Customer prepayments (AR)</h2>
        <p>
          Before the first order: <strong>Enable AR Prepayments</strong> is on, the Prepayment G/L Account and both
          number series are set, and the customer has a Payment Terms Code.
        </p>
        <ol className="!pl-0">
          <Step n={1}>Create the sales order and add its lines. The <strong>ERP Prepayments</strong> group appears on the order.</Step>
          <Step n={2}>Set <strong>ERP Prepayment %</strong> (the amount calculates) or <strong>ERP Prepayment Amount</strong> (the percentage calculates). Adjust <strong>ERP If Unpaid Hold</strong> if this order needs a different hold.</Step>
          <Step n={3}><strong>Release</strong> the order. The prepayment is recalculated from the current lines; a Document Release hold may stop the release here.</Step>
          <Step n={4}>Choose <strong>Posting</strong>, then <strong>Create ERP Prepayment Invoice</strong>, and confirm the amount. The invoice links back to the order and carries its currency.</Step>
          <Step n={5}><strong>Post</strong> the prepayment invoice. It creates the customer ledger entry and an <strong>ERP Prepayment Ledger Entry</strong>.</Step>
          <Step n={6}>Record the customer payment in a cash receipt journal and <strong>Apply Entries</strong> to the prepayment invoice. Posting it closes the prepayment invoice and records the payment in the prepayment ledger.</Step>
          <Step n={7}>Ship and invoice the order as usual. The app adds a negative G/L line for the prepayment to the final invoice, so the customer owes the net amount. A residual prepayment beyond the invoice amount is credited back automatically.</Step>
        </ol>
        <p>
          To check where an order stands, choose <strong>Posting</strong>, then <strong>ERP Prepayment Status</strong>. It shows the order
          amount, required prepayment, posted and available amounts, and what has been deducted so far.
        </p>
        <Note title="One ledger entry per final invoice">
          <p>
            The deduction is a negative line on the posted invoice itself, so the customer ledger shows the final
            invoice at its net amount. Reports that counted two customer ledger entries per prepaid invoice need to be
            rechecked.
          </p>
        </Note>

        <h2 id="ap-flow">Vendor prepayments (AP)</h2>
        <p>
          The AP side mirrors AR with its own switch, account, number series and hold default. Before the first purchase
          order: <strong>Enable AP Prepayments</strong> is on and the AP Prepayment G/L Account and AP number series are set.
        </p>
        <ol className="!pl-0">
          <Step n={1}>Create the purchase order and expand <strong>ERP Vendor Prepayments</strong>.</Step>
          <Step n={2}>Set <strong>ERP Prepayment %</strong> or <strong>ERP Prepayment Amount</strong>, and the hold if needed.</Step>
          <Step n={3}><strong>Release</strong> the order, then choose <strong>Posting</strong>, <strong>Create ERP Vendor Prepayment Invoice</strong>.</Step>
          <Step n={4}>Pay the vendor in a payment journal and apply the payment to the prepayment invoice.</Step>
          <Step n={5}>Receive and invoice the order. The prepayment is deducted from the final purchase invoice and recorded in the prepayment ledger with Source Type Vendor.</Step>
        </ol>

        <h2 id="reversing">Reversing a prepayment</h2>
        <p>
          If a customer or vendor cancels before the final invoice, open the source order and use{" "}
          <strong>Create ERP Prepayment Credit Memo</strong> (AR) or <strong>Create ERP Vendor Prepayment Credit Memo</strong> (AP).
        </p>
        <Note title="Don't use Cancel or Correct on a prepayment invoice">
          <p>
            Business Central&apos;s standard Cancel, Correct and credit memo actions don&apos;t carry the prepayment
            markers or the link to the order, so the order would keep showing the original prepayment as available to
            deduct. If that has already happened, run <strong>Create ERP Prepayment Credit Memo</strong> for the residual on
            the source order, then post a manual credit memo against the customer to reverse the duplicated cash postings.
          </p>
        </Note>

        <h2 id="pipa">Partial invoice application (PIPA)</h2>
        <p>Use PIPA when an order is invoiced in several partial shipments and the prepayment should be consumed gradually.</p>
        <h3>Percentage</h3>
        <ol>
          <li>On the order, set <strong>ERP PIPA</strong> to <em>Percentage</em> and <strong>ERP Partial Inv. Prepayment %</strong>, for example 50.</li>
          <li>Each partial invoice deducts that percentage of the amount being invoiced, capped at the remaining prepayment balance.</li>
        </ol>
        <h3>Remaining Amount</h3>
        <p>Set <strong>ERP PIPA</strong> to <em>Remaining Amount</em> and the next partial invoice deducts the entire remaining balance.</p>
        <p>Holds are checked before PIPA: a Shipment Creation hold on an unpaid prepayment blocks the partial shipment whatever the PIPA setting.</p>

        <h2 id="holds">If Unpaid Hold</h2>
        <p>What the app blocks while a prepayment invoice for the order is unpaid:</p>
        <table>
          <thead>
            <tr><th scope="col">Setting</th><th scope="col">Effect</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>None</strong></td><td>No enforcement.</td></tr>
            <tr><td><strong>Shipment Creation</strong></td><td>Blocks shipping (warehouse shipment or posting Ship) while the prepayment is open. For &ldquo;ship after payment&rdquo; terms.</td></tr>
            <tr><td><strong>Document Release</strong></td><td>Blocks releasing the order until the prepayment invoice exists and is paid.</td></tr>
            <tr><td><strong>Do not allow</strong></td><td>Blocks any posting on the order while unpaid prepayment invoices exist.</td></tr>
          </tbody>
        </table>
        <p>
          The hold comes from the order itself, otherwise from the order&apos;s Payment Terms, otherwise from the default
          on the configuration page (AR and AP separately).
        </p>

        <h2 id="payment-terms">Defaults from Payment Terms</h2>
        <p>Payment Terms gain three fields, so terms like &ldquo;25% deposit&rdquo; fill themselves in on new orders:</p>
        <ul>
          <li><strong>ERP If Unpaid Hold</strong></li>
          <li><strong>ERP Default Prepayment %</strong></li>
          <li><strong>ERP Require Prepayment</strong>: makes a prepayment mandatory for orders using these terms.</li>
        </ul>

        <h2 id="currency">Multi-currency</h2>
        <p>
          With <strong>Enable Multi-Currency</strong> on, each prepayment ledger entry records the order&apos;s currency, the
          amount in that currency and the amount in local currency at the posting date&apos;s exchange rate. When a
          prepayment is paid at a different rate, Business Central&apos;s standard application posts the realized gain or
          loss. Companies with an additional reporting currency also get ACY amounts.
        </p>

        <h2 id="reports">Reports and role centers</h2>
        <table>
          <thead>
            <tr><th scope="col">Report</th><th scope="col">Shows</th></tr>
          </thead>
          <tbody>
            <tr><td>ERP Prepayment Statement</td><td>Prepayment ledger entries per customer for a date range.</td></tr>
            <tr><td>ERP Vendor Prepayment Aging</td><td>Unpaid vendor prepayments with remaining amount and days open.</td></tr>
            <tr><td>ERP Prepayment Trial Balance</td><td>AR and AP prepayment entries together, for reconciling against the G/L at month end.</td></tr>
            <tr><td>ERP Print AR / AP Prepayment Invoice</td><td>Printable prepayment invoices for customers and for AP records.</td></tr>
          </tbody>
        </table>
        <p>
          Two role centers are included: <strong>ERP Prepayment Manager (AR)</strong> and <strong>ERP Vendor Prepayment Manager (AP)</strong>,
          with cues for open prepayments and unpaid prepayment invoices. Choose one under <strong>My Settings</strong>,{" "}
          <strong>Role</strong>. <strong>ERP Batch Posting</strong> posts prepayment documents for a date range, AR, AP or both.
        </p>

        <h2 id="audit">Audit log and retention</h2>
        <p>
          With <strong>Enable Audit Logging</strong> on, changes to prepayment ledger objects are written to the activity log.
          Entries older than <strong>Retain Audit Days</strong> (365 recommended) are archived by the cleanup job. The{" "}
          <strong>ERP Prepayment Invoice Snapshots</strong> page keeps a row for every prepayment invoice draft with its
          status: Open, Posted or Deleted.
        </p>
        <p>
          The <strong>Log Document Identifiers in Telemetry</strong> setting (on by default) controls whether customer and vendor
          numbers are included in telemetry events. Turn it off to keep those identifiers inside your tenant.
        </p>

        <h2 id="extending">Extending the app</h2>
        <p>
          The app raises an integration event just before it saves each record it creates, so your own extension can
          set tax, dimension or custom fields without a new version of ERP Prepayments:
        </p>
        <ul>
          <li><code>OnBeforeModifyPrepmtDocHeader</code>: prepayment invoice or credit memo header</li>
          <li><code>OnBeforeInsertPrepmtDocLine</code>: G/L line on a prepayment document</li>
          <li><code>OnBeforeInsertDeductionLine</code>: deduction line on the final invoice (don&apos;t change quantities or amounts)</li>
          <li><code>OnBeforePostPrepmtCreditJnlLine</code>: journal line crediting a residual prepayment</li>
          <li><code>OnBeforePostPrepmtVendorJnlLine</code>: journal line posting an AP prepayment to the vendor</li>
        </ul>

        <h2 id="troubleshooting">Troubleshooting</h2>
        <h3>The prepayment amount doesn&apos;t calculate</h3>
        <p>Check that <strong>Enable Prepayments</strong> and the side (AR or AP) are on, that <strong>ERP Prepayment %</strong> is set, and that the order has an amount.</p>
        <h3>&ldquo;Cannot create prepayment invoice&rdquo;</h3>
        <p>Check the posted prepayment invoice number series, the prepayment G/L account, the user&apos;s permission set, and the minimum amount and maximum percentage on the configuration page. A blocked vendor can&apos;t receive a prepayment invoice.</p>
        <h3>&ldquo;Standard Prepayments have been disabled&rdquo;</h3>
        <p>Someone set the standard <em>Prepayment %</em> while <strong>Disable Std. Prepayments</strong> is on. Use the ERP fields instead.</p>
        <h3>&ldquo;Cannot post order with unpaid prepayment invoices&rdquo;</h3>
        <p>The hold is <em>Do not allow</em> and a prepayment is still open. Post and apply the payment, then post again.</p>
        <h3>The hold doesn&apos;t stop anything</h3>
        <p>Check the hold on the order itself, that a prepayment invoice exists for the order, and that it is actually unpaid.</p>
        <h3>Tax app error on posting (&ldquo;Tax Area Code must be equal to&hellip;&rdquo;)</h3>
        <p>Give the customer or vendor the Tax Area Code your tax app expects, set a tax-exempt Tax Group Code on the prepayment G/L account, and map that group to a non-taxable code in the tax app. See <a href="#sales-tax">Sales tax on prepayment lines</a>.</p>
        <h3>&ldquo;AP Prepayment G/L Account not configured&rdquo;</h3>
        <p>Set <strong>AP Prepayment G/L Account No.</strong> on the AP Setup FastTab.</p>
        <h3>Posting Preview fails from a job queue or API</h3>
        <p>Posting Preview only works in an interactive session.</p>

        <h2 id="support">Getting support</h2>
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. We reply within one business day. Include your
          Business Central version, the ERP Prepayments version (from Extension Management), whether it&apos;s a
          production or sandbox environment, the order or document number, the steps you took, and a screenshot of any
          error. More in the <Link href="/help">help center</Link>.
        </p>
      </DocBody>
    </>
  );
}
