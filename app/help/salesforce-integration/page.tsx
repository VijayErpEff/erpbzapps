import type { Metadata } from "next";
import Link from "next/link";
import { DocBody, DocHeader, Note, type TocItem } from "../_doc/Doc";
import { SUPPORT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Salesforce Integration help: setup and user guide",
  description:
    "Connect Business Central to Salesforce: External Client App setup, authentication, entity and field mappings, record matching, conflict resolution, retries, Sync Staging, rollback and permission sets.",
  alternates: { canonical: "https://erpbizapps.com/help/salesforce-integration" },
};

const toc: TocItem[] = [
  { id: "overview", label: "How it works" },
  { id: "salesforce-setup", label: "Salesforce: External Client App" },
  { id: "bc-setup", label: "Business Central: connect" },
  { id: "first-mapping", label: "Your first mapping" },
  { id: "mapping-modes", label: "Standard and Document mappings" },
  { id: "direction", label: "Direction and priority" },
  { id: "field-mappings", label: "Field mappings and transformations" },
  { id: "matching", label: "Record matching (key field pairs)" },
  { id: "conflicts", label: "Conflict resolution" },
  { id: "deletes", label: "Deleted records" },
  { id: "errors", label: "Retries and errors" },
  { id: "staging", label: "Sync Staging" },
  { id: "rollback", label: "Rollback" },
  { id: "bulk", label: "Initial loads (Bulk API)" },
  { id: "environments", label: "Moving mappings between environments" },
  { id: "permissions", label: "Permission sets" },
  { id: "faq", label: "FAQ" },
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

export default function SalesforceHelpPage() {
  return (
    <>
      <DocHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Help", href: "/help" },
          { label: "Salesforce Integration" },
        ]}
        title="Salesforce Integration: setup and user guide"
        intro={
          <p>
            How to connect Business Central to your Salesforce org, map records and documents between them, and keep the
            sync healthy. For an overview, see the{" "}
            <Link
              className="text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700"
              href="/products/salesforce-integration"
            >
              product page
            </Link>
            .
          </p>
        }
        meta={[
          { label: "Applies to", value: "Business Central online, version 27 and later" },
          { label: "Markets", value: "United States, Canada" },
          { label: "Audience", value: "Integration admins, BC and Salesforce admins" },
        ]}
      />

      <DocBody toc={toc}>
        <h2 id="overview">How it works</h2>
        <p>
          The app runs inside Business Central and talks to Salesforce over the Salesforce REST API, authenticated with
          OAuth 2.0 through an External Client App in your org. You decide what syncs with <strong>entity mappings</strong>:
          a Business Central table paired with a Salesforce object, the fields that move between them, the direction,
          and what happens on conflicts and deletions.
        </p>
        <p>
          Every synced pair is remembered as a <strong>record link</strong> (Business Central SystemId to Salesforce record ID),
          and every run is logged per record. Anything that can&apos;t be written goes to <strong>Sync Staging</strong> with its
          data and the reason.
        </p>

        <h2 id="salesforce-setup">Salesforce: External Client App</h2>
        <p>A Salesforce admin does this once per org.</p>
        <ol>
          <li>In Salesforce Setup, open <strong>External Client Apps</strong> and create a new one with OAuth enabled.</li>
          <li>Set the callback URL to <code>https://businesscentral.dynamics.com/OAuthLanding.htm</code>.</li>
          <li>On the <strong>Settings</strong> tab, enable the <strong>Client Credentials Flow</strong> for unattended server-to-server sync.</li>
          <li>On the <strong>Policies</strong> tab, set the <strong>Run As</strong> user, and add the profiles or permission sets allowed to use the app under <strong>Permitted Users</strong>.</li>
          <li>Copy the <strong>Consumer Key</strong>, the <strong>Consumer Secret</strong> and your <strong>My Domain URL</strong> (for example <code>https://yourorg.my.salesforce.com</code>).</li>
        </ol>
        <p>
          The Run As user&apos;s permissions decide which objects and fields the sync can read and write. Give it access
          to every field you plan to map.
        </p>

        <h2 id="bc-setup">Business Central: connect</h2>
        <ol className="!pl-0">
          <Step n={1}>Search for <strong>Salesforce Integration Setup</strong>.</Step>
          <Step n={2}>Choose the <strong>Auth Flow Type</strong>. <em>Client Credentials</em> is the choice for production: no user sign-in, tokens are fetched with the consumer key and secret. <em>Authorization Code (PKCE)</em> signs in interactively and suits testing.</Step>
          <Step n={3}>Enter the <strong>SF Login URL</strong>, <strong>Consumer Key</strong> and <strong>Consumer Secret</strong>. With Client Credentials the login URL must be your My Domain URL; with PKCE use <code>https://login.salesforce.com</code> or <code>https://test.salesforce.com</code> for a sandbox.</Step>
          <Step n={4}>Choose <strong>Authenticate</strong>, then <strong>Test Connection</strong>.</Step>
          <Step n={5}>In <strong>Extension Management</strong>, make sure the app is allowed to make HTTP requests (<em>Allow HttpClient Requests</em>).</Step>
        </ol>
        <Note title="The most common connection error">
          <p>
            <code>invalid_grant: request not supported on this domain</code> means Client Credentials is pointed at{" "}
            <code>login.salesforce.com</code>. Use your My Domain URL.
          </p>
        </Note>

        <h2 id="first-mapping">Your first mapping</h2>
        <ol className="!pl-0">
          <Step n={1}>In the <strong>Entity Mapping List</strong>, choose <strong>New</strong>, then set the BC table and the Salesforce object (for example Customer and Account).</Step>
          <Step n={2}>Use <strong>Auto-Map Fields</strong>, then review the field mappings and remove what you don&apos;t want synced.</Step>
          <Step n={3}>Add <strong>Key Field Pairs</strong> so existing records can be matched, for example Customer <code>No.</code> to Account <code>AccountNumber</code>.</Step>
          <Step n={4}>If the data already exists on both sides, run <strong>Match Existing Records</strong> before the first sync.</Step>
          <Step n={5}>Run a <strong>Dry Run</strong> to see what would be created, updated or skipped without writing anything.</Step>
          <Step n={6}>Run <strong>Sync Now</strong>, or schedule the sync with a job queue entry.</Step>
        </ol>
        <p>
          Templates are included for Account, Contact and Product, customer finance, invoices with payment status, and
          won opportunities as sales orders. Start from one and adjust it.
        </p>

        <h2 id="mapping-modes">Standard and Document mappings</h2>
        <table>
          <thead>
            <tr><th scope="col">Mode</th><th scope="col">Structure</th><th scope="col">Example</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Standard</strong></td><td>One BC table to one Salesforce object.</td><td>Customer to Account</td></tr>
            <tr><td><strong>Document</strong></td><td>A header table and line tables to a header object and line objects.</td><td>Sales invoice header and lines to an invoice object and its line object</td></tr>
          </tbody>
        </table>
        <p>
          In Document mode each line table has a <strong>Line Error Handling</strong> setting, applied in both directions:
        </p>
        <ul>
          <li>
            <strong>All or Nothing</strong> (default): the header and its new and changed lines are written in one unit. If a line
            fails, nothing from that document is written. To Salesforce this is one request of up to 500 records; documents
            with more changed records than that are staged with that reason.
          </li>
          <li>
            <strong>Sync Valid Lines</strong>: the header first, then each line on its own. Valid lines are written, a failing
            line is logged and staged by itself.
          </li>
        </ul>
        <p>Either way, one failed document never stops the run; the next document is processed.</p>

        <h2 id="direction">Direction and priority</h2>
        <ul>
          <li><strong>Sync Direction</strong>: <em>Bidirectional</em>, <em>SF to BC</em> or <em>BC to SF</em>, per mapping.</li>
          <li><strong>Sync Priority</strong> (1 to 999): lower runs first. Give parents lower numbers than children, for example Accounts 10, Contacts 20, Opportunities 30.</li>
          <li><strong>Sync Batch Size</strong>, <strong>Max Retries</strong> and <strong>Sync Frequency Override</strong> can be set per mapping; 0 uses the global setting.</li>
        </ul>

        <h2 id="field-mappings">Field mappings and transformations</h2>
        <p>Each field mapping pairs a BC field with a Salesforce field and a transformation:</p>
        <table>
          <thead>
            <tr><th scope="col">Transformation</th><th scope="col">Use it to</th></tr>
          </thead>
          <tbody>
            <tr><td>Direct</td><td>Copy the value with automatic type conversion (the default).</td></tr>
            <tr><td>Concatenate</td><td>Build one value from several fields with a template.</td></tr>
            <tr><td>Formula</td><td>Calculate or apply text functions.</td></tr>
            <tr><td>Lookup</td><td>Translate a value through another BC table.</td></tr>
            <tr><td>Constant</td><td>Always write a fixed value.</td></tr>
            <tr><td>Conditional</td><td>Pick a value with if / then / else.</td></tr>
            <tr><td>Case</td><td>Pick the value of the first condition that holds, instead of nesting conditionals.</td></tr>
            <tr><td>Related Entity</td><td>Resolve a Salesforce lookup field through another mapping&apos;s record links, such as a Contact&apos;s AccountId.</td></tr>
            <tr><td>Option Map</td><td>Translate Salesforce picklist values to BC options or codes: <code>SFValue1=BCValue1;SFValue2=BCValue2</code>.</td></tr>
            <tr><td>Multi-Select Picklist</td><td>Handle semicolon-separated multi-select picklists.</td></tr>
            <tr><td>Custom</td><td>Run a transformer written in AL in your own extension.</td></tr>
          </tbody>
        </table>
        <p>
          Use <strong>SF Field Lookup</strong> to browse your org&apos;s objects and fields instead of typing API names. Set
          a <strong>Max Length</strong> on a field mapping when a BC value can be longer than the Salesforce field.
        </p>

        <h2 id="matching">Record matching (key field pairs)</h2>
        <p>
          Record links tie a BC SystemId to a Salesforce record ID. To pair records that already exist on both sides, the
          sync compares the business fields you list as <strong>Key Field Pairs</strong>. Add several rows for a composite key;
          all of them must match. Key values compare by their Salesforce type, so text <code>0010</code> does not match{" "}
          <code>10</code>.
        </p>

        <h2 id="conflicts">Conflict resolution</h2>
        <p>
          On a bidirectional mapping a conflict means both sides changed the same record since they last agreed. After
          each sync the app stores a fingerprint of the BC record&apos;s mapped fields; when a changed Salesforce record
          arrives and the BC fingerprint has moved too, that&apos;s a conflict. Changes to unmapped fields never cause one.
          The rule is applied before anything is written:
        </p>
        <table>
          <thead>
            <tr><th scope="col">Rule</th><th scope="col">Result</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>SF Wins</strong></td><td>Salesforce values overwrite BC.</td></tr>
            <tr><td><strong>BC Wins</strong></td><td>BC values overwrite Salesforce.</td></tr>
            <tr><td><strong>Latest Wins</strong></td><td>The more recent change wins (BC SystemModifiedAt against Salesforce LastModifiedDate).</td></tr>
            <tr><td><strong>Manual</strong></td><td>Nothing is written. The pairing is flagged <em>Has Conflict</em> for review.</td></tr>
          </tbody>
        </table>
        <p>
          To settle a manual conflict, open the pairing, compare with <strong>Open BC Record</strong> and{" "}
          <strong>Open in Salesforce</strong>, then either <strong>Resync This Record</strong> (choose which version to keep) or{" "}
          <strong>Resolve Conflict</strong> (keep both as they are now). While a conflict is open, the record isn&apos;t
          synced in either direction.
        </p>

        <h2 id="deletes">Deleted records</h2>
        <p>
          Deletions are detected on both sides. Per mapping, <strong>On SF Delete</strong> and <strong>On BC Delete</strong> decide
          whether to only flag the pairing, delete the record on the other side, or ignore it. Use{" "}
          <strong>Find Orphaned Links</strong> on the record link list to find pairings whose BC record is gone.
        </p>

        <h2 id="errors">Retries and errors</h2>
        <p>
          A record that fails is retried by the scheduled sync with growing waits (1, 2, 4, 8, 16 minutes&hellip;). The
          number of retries is set globally and per mapping (default 3, maximum 10). Salesforce rate limits (HTTP 429)
          and expired tokens (HTTP 401) are handled automatically. Only one sync runs at a time.
        </p>
        <table>
          <thead>
            <tr><th scope="col">Salesforce error</th><th scope="col">What to do</th></tr>
          </thead>
          <tbody>
            <tr><td><code>invalid_app_access</code></td><td>Add the Run As user&apos;s profile to Permitted Users in the External Client App.</td></tr>
            <tr><td><code>REQUIRED_FIELD_MISSING</code></td><td>Map the field, or give it a Constant.</td></tr>
            <tr><td><code>DUPLICATE_VALUE</code></td><td>Run Match Existing Records first.</td></tr>
            <tr><td><code>INVALID_FIELD</code></td><td>Check the API name with SF Field Lookup.</td></tr>
            <tr><td><code>FIELD_CUSTOM_VALIDATION_EXCEPTION</code></td><td>A Salesforce validation rule rejected the data. Fix the data or the mapping, then Reprocess.</td></tr>
            <tr><td><code>STRING_TOO_LONG</code></td><td>Set Max Length on the field mapping.</td></tr>
            <tr><td><code>UNABLE_TO_LOCK_ROW</code></td><td>Temporary; the retry handles it.</td></tr>
          </tbody>
        </table>

        <h2 id="staging">Sync Staging</h2>
        <p>
          <strong>Sync Staging</strong> (from the setup page) lists every record that couldn&apos;t be written, in both directions,
          with the data it was written with and the error. For documents, records are grouped by document.
        </p>
        <ul>
          <li><strong>Reprocess</strong>: write again from the source, after you&apos;ve fixed the cause.</li>
          <li><strong>Edit Staged Data</strong> and <strong>Reprocess with Staged Data</strong> (Salesforce to BC): correct the staged values and write those instead.</li>
          <li><strong>Discard</strong>: take the record out of staging.</li>
        </ul>
        <p>
          Resolved records stay as history with how and when they were resolved and by whom. Retention is set on the
          setup page or per mapping (0 keeps them indefinitely); <strong>Purge Staging History</strong> is limited to admins.
        </p>

        <h2 id="rollback">Rollback</h2>
        <p>
          With <strong>Enable Detailed Logging</strong> on, the app saves the BC values of each record before a sync changes it.{" "}
          <strong>Revert Sync Run</strong> (sync log) or <strong>Revert Record</strong> (record sync log) puts those values back.
          Rollback affects Business Central only; on a two-way mapping the next sync sends the restored values to
          Salesforce. Records deleted since the sync can&apos;t be reverted.
        </p>

        <h2 id="bulk">Initial loads (Bulk API)</h2>
        <p>
          For thousands of records, use <strong>Bulk Sync</strong>, <strong>Bulk Upsert</strong> (with a Salesforce External ID
          field) or <strong>Initial Load</strong> on a Standard mapping. These use the Salesforce Bulk API 2.0, send only
          records that aren&apos;t paired yet, and log every record like a normal run. A key field is required so results
          can be linked back to BC records.
        </p>

        <h2 id="environments">Moving mappings between environments</h2>
        <p>
          <strong>Export All Mappings</strong> on the entity mapping list writes a JSON file; import it in the target
          environment. Re-importing a mapping with overwrite re-creates its field mappings, which restarts conflict
          baselines for that mapping.
        </p>

        <h2 id="permissions">Permission sets</h2>
        <table>
          <thead>
            <tr><th scope="col">Permission set</th><th scope="col">For</th></tr>
          </thead>
          <tbody>
            <tr><td><code>SFI Admin</code></td><td>Integration admins: configure mappings, run and troubleshoot syncs.</td></tr>
            <tr><td><code>SFI User</code></td><td>People who monitor syncs, review logs and resync records, without deleting configuration.</td></tr>
          </tbody>
        </table>

        <h2 id="faq">FAQ</h2>
        <h3>Records already exist in both systems. Will the first sync duplicate them?</h3>
        <p>Not if you add Key Field Pairs and run Match Existing Records before the first sync.</p>
        <h3>Can one BC table sync to more than one Salesforce object?</h3>
        <p>Yes. Create a separate entity mapping for each object.</p>
        <h3>How do I keep certain records out of the sync?</h3>
        <p>Set a <strong>BC Filter</strong> on the mapping, for example only customers that aren&apos;t blocked.</p>
        <h3>How do I map a picklist?</h3>
        <p>Use the Option Map transformation.</p>
        <h3>How do I sync a lookup such as Contact.AccountId?</h3>
        <p>Use Related Entity, pointing at the mapping that pairs the parent records, and give the parent mapping the lower Sync Priority.</p>
        <h3>Can I try a configuration without changing data?</h3>
        <p>Yes, Dry Run shows what a sync would create, update or skip and writes nothing.</p>

        <h2 id="support">Getting support</h2>
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. We reply within one business day. Include your
          Business Central version, the app version, production or sandbox, whether your Salesforce org is production or
          sandbox, the entity mapping code, the error text from the record sync log or Sync Staging, and the steps that
          led to it. More in the <Link href="/help">help center</Link>.
        </p>
      </DocBody>
    </>
  );
}
