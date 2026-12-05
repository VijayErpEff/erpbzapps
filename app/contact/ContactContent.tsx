import Link from "next/link";
import ContactForm from "@/components/contact/ContactForm";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_E164,
  CONTACT_ADDRESS,
  BUSINESS_HOURS,
  SUPPORT_EMAIL,
} from "@/lib/constants";

const nextSteps = [
  { title: "We reply", body: "Within one business day, from a person, usually with a couple of questions." },
  { title: "A 30-minute call", body: "With the people who would do the work. No charge, no slide deck." },
  { title: "A written scope", body: "If it's a fit: phases, dates and a fixed price per phase, before anything starts." },
];

const linkCls =
  "inline-flex items-center min-h-[44px] font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:decoration-brand-600 hover:text-brand-800";

export default function ContactContent() {
  return (
    <>
      <section className="pt-8 pb-section-sm">
        <div className="container-wide">
          <h1 className="text-display text-ink max-w-[16ch]">
            Tell us what&apos;s <span className="mark">not working</span>.
          </h1>
          <p className="text-body-lg text-muted mt-5 max-w-[58ch]">
            A slow month-end, a CRM nobody trusts, two systems that disagree. A few sentences is plenty to start.
          </p>
        </div>
      </section>

      <section className="pb-section">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9 space-y-12" aria-label="Other ways to reach us">
            <div>
              <h2 className="text-title text-ink">Direct lines</h2>
              <dl className="mt-4 border-t-2 border-ink text-body">
                <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-2 border-b border-line items-center">
                  <dt className="text-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${CONTACT_EMAIL}`} className={linkCls}>
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-2 border-b border-line items-center">
                  <dt className="text-muted">Phone</dt>
                  <dd>
                    <a href={`tel:${CONTACT_PHONE_E164}`} className={`${linkCls} tabular`}>
                      {CONTACT_PHONE}
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-3 border-b border-line">
                  <dt className="text-muted">Hours</dt>
                  <dd className="text-ink">{BUSINESS_HOURS}</dd>
                </div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-3 border-b border-line">
                  <dt className="text-muted">Office</dt>
                  <dd className="text-ink">{CONTACT_ADDRESS}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="text-title text-ink">What happens next</h2>
              <ol className="mt-4 border-t-2 border-ink">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-2 py-4 border-b border-line">
                    <span className="font-display font-extrabold text-brand-600 tabular" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-sans text-body font-semibold text-ink">{s.title}</h3>
                      <p className="text-caption text-muted mt-1">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg bg-wash border border-line p-5">
              <h2 className="text-body font-semibold text-ink">Using one of our apps?</h2>
              <p className="text-caption text-muted mt-1">
                For help with ERP Prepayments or Salesforce Integration, email{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                or see the{" "}
                <Link href="/help" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-700">
                  help center
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
