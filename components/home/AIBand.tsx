import Button from "@/components/ui/Button";

type UseCase = { system: string; title: string; body: string };

/* Features named here exist in the products today; check them against the
   Business Central release plan and Salesforce release notes when updating. */
const useCases: UseCase[] = [
  {
    system: "Business Central",
    title: "Orders from the inbox",
    body: "The Sales Order Agent reads customer emails, checks stock and drafts the quote or order. Someone on your team reviews it before it goes out.",
  },
  {
    system: "Business Central",
    title: "Vendor bills without retyping",
    body: "The Payables Agent picks up invoices from the AP mailbox and prepares purchase invoices, matched to the vendor and the order, for approval.",
  },
  {
    system: "Salesforce",
    title: "Answers for reps and customers",
    body: "Agentforce agents and Prompt Builder templates grounded in your own records, including order, invoice and credit data that lives in Business Central.",
  },
  {
    system: "Both",
    title: "Agents for the process that's yours alone",
    body: "When the built-in agents don't fit, we design custom ones in Business Central's agent tools, AL or Apex, with the same review steps.",
  },
];

/**
 * The AI practice: a dark band in the middle of the homepage. Left: the stance.
 * Right: concrete jobs agents do in the systems clients already pay for.
 */
export default function AIBand() {
  return (
    <section className="bg-brand-900 text-canvas py-section" aria-labelledby="ai-title">
      <div className="container-wide grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <h2 id="ai-title" className="text-display text-canvas max-w-[16ch]">
            AI that does a <span className="text-mark">real job</span>, in systems you already pay for.
          </h2>
          <p className="mt-6 text-body-lg text-brand-200 max-w-[44ch]">
            Copilot and agents now ship inside Business Central and Salesforce. Most of the work is deciding which
            process to hand over, cleaning the data it will read, setting what it may touch, and keeping a person on
            the approval. That&apos;s the part we do.
          </p>
          <div className="mt-9">
            <Button href="/services/ai" variant="mark" size="lg">
              How we run AI projects
              <span aria-hidden="true" className="transition-transform duration-fast ease-out group-hover/btn:translate-x-0.5">
                →
              </span>
            </Button>
          </div>
        </div>

        <ul className="lg:col-span-6 lg:col-start-7 border-t border-brand-600">
          {useCases.map((u) => (
            <li key={u.title} className="grid gap-2 py-7 border-b border-brand-700 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <p className="text-micro font-semibold text-brand-300 sm:pt-1.5">{u.system}</p>
              <div>
                <h3 className="text-headline text-canvas">{u.title}</h3>
                <p className="mt-2 text-body text-brand-200 max-w-[52ch]">{u.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
