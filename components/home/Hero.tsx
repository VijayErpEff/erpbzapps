import Button from "@/components/ui/Button";
import PhotoFigure from "@/components/ui/PhotoFigure";
import { CONTACT_PHONE, CONTACT_PHONE_E164, CTA_LABEL } from "@/lib/constants";
import { PHOTOS } from "@/lib/photos";

/*
 * Text on the left, a full-height warehouse photo bleeding off the right edge.
 * On phones the photo comes first, full width, so the first screen isn't only text.
 */
export default function Hero() {
  return (
    <section className="relative pt-16 lg:pt-28 overflow-x-clip">
      <div className="container-wide grid lg:grid-cols-12 lg:gap-12 lg:items-center">
        <PhotoFigure
          photo={PHOTOS["warehouse-racks"]}
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="-mx-5 sm:-mx-8 lg:mx-0 lg:order-2 lg:col-span-6 lg:-mr-[8vw] xl:-mr-[12vw]"
          imgClassName="h-[220px] sm:h-[320px] lg:h-[560px]"
        />

        <div className="pt-8 lg:pt-0 lg:order-1 lg:col-span-6">
          <h1 className="text-display sm:text-display-xl text-ink max-w-[14ch]">
            Business Central and Salesforce consultants
          </h1>
          <p className="mt-6 text-body-lg text-ink-soft max-w-[54ch]">
            We implement Microsoft Dynamics 365 Business Central for distributors, manufacturers and food companies,
            move them off Dynamics GP, NAV and QuickBooks, connect Salesforce, and help them decide which of the new
            Copilot and agent features are worth using.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/contact" size="lg">
              {CTA_LABEL}
            </Button>
            <a
              href={`tel:${CONTACT_PHONE_E164}`}
              className="inline-flex min-h-[44px] items-center text-body font-semibold text-ink tabular underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              or call {CONTACT_PHONE}
            </a>
          </div>
          <p className="mt-8 text-caption text-muted">Dunedin, Florida. Clients across the US and Canada.</p>
        </div>
      </div>
    </section>
  );
}
