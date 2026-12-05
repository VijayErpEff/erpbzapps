import Button from "./Button";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_E164 } from "@/lib/constants";

type CTABannerProps = {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
};

/**
 * Closing call to action. Solid ledger green, 7/5 split: the ask on the left,
 * the direct lines (email, phone) on the right for people who'd rather not fill a form.
 */
export default function CTABanner({ title, subtitle, buttonText, buttonHref }: CTABannerProps) {
  return (
    <section className="relative bg-brand-800 text-canvas overflow-hidden" aria-labelledby="cta-title">
      {/* Ruled-paper texture, faint */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0, transparent 31px, var(--c-canvas) 31px, var(--c-canvas) 32px)",
        }}
        aria-hidden="true"
      />
      <div className="container-wide relative py-section grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id="cta-title" className="text-display text-canvas max-w-[18ch]">
            {title}
          </h2>
          {subtitle && <p className="text-body-lg text-brand-200 mt-5 max-w-[48ch]">{subtitle}</p>}
          <div className="mt-9">
            <Button href={buttonHref} variant="mark" size="lg">
              {buttonText}
              <span aria-hidden="true" className="transition-transform duration-fast ease-out group-hover/btn:translate-x-0.5">
                →
              </span>
            </Button>
          </div>
        </div>

        <dl className="lg:col-span-4 lg:col-start-9 border-t border-brand-600 text-body">
          <div className="flex items-baseline justify-between gap-6 py-4 border-b border-brand-600">
            <dt className="text-brand-200">Email</dt>
            <dd>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-canvas underline decoration-brand-400 underline-offset-4 hover:decoration-mark inline-flex min-h-[44px] items-center"
              >
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-6 py-4 border-b border-brand-600">
            <dt className="text-brand-200">Phone</dt>
            <dd>
              <a
                href={`tel:${CONTACT_PHONE_E164}`}
                className="font-semibold text-canvas tabular underline decoration-brand-400 underline-offset-4 hover:decoration-mark inline-flex min-h-[44px] items-center"
              >
                {CONTACT_PHONE}
              </a>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-6 py-4">
            <dt className="text-brand-200">Reply</dt>
            <dd className="text-canvas">Within one business day</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
