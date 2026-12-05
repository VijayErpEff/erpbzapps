const commitments = [
  {
    title: "Sized for small and mid-size companies",
    body: "We scope to what your team will use in the first year. No modules you pay for and never open.",
  },
  {
    title: "One team from scoping to support",
    body: "The people who configure your system answer the support email. Nothing gets lost in a handoff.",
  },
  {
    title: "Fixed-phase quotes",
    body: "Each phase has a written scope and a price before it starts. Changes are quoted before they're done.",
  },
  {
    title: "Your data stays yours",
    body: "Your Business Central and Salesforce tenants, your records, your configuration. AI features run inside those tenants, with permissions you approve. We document what we set up so your team understands it.",
  },
];

export default function ValueProps() {
  return (
    <section className="py-section bg-wash border-t border-line" aria-labelledby="expect-title">
      <div className="container-wide grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="expect-title" className="text-display-sm text-ink lg:sticky lg:top-28">
            What you can hold us to
          </h2>
        </div>
        <dl className="lg:col-span-8 border-t border-ink">
          {commitments.map((c) => (
            <div key={c.title} className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8 py-6 border-b border-line">
              <dt className="text-title text-ink">{c.title}</dt>
              <dd className="text-body text-ink-soft">{c.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
