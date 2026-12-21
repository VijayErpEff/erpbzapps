import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { PHOTOS } from "@/lib/photos";
import { VIDEOS } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Photo and video credits",
  description: "Credits and licences for the photographs and video clips used on erpbizapps.com.",
  alternates: { canonical: "https://erpbizapps.com/credits" },
};

export default function CreditsPage() {
  return (
    <>
      <Breadcrumbs width="main" items={[{ label: "Home", href: "/" }, { label: "Photo and video credits" }]} />
      <section className="container-main pt-6 pb-section">
        <h1 className="text-display-sm text-ink">Photo and video credits</h1>
        <p className="mt-4 text-body text-ink-soft max-w-[62ch]">
          The photographs on this site come from Wikimedia Commons under the licences listed below. They show the
          kinds of businesses we work with, not our staff, offices or clients.
        </p>
        <ul className="mt-8 border-t border-ink">
          {Object.values(PHOTOS).map((p) => (
            <li key={p.src} className="py-4 border-b border-line grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
              <span className="text-body text-ink">
                {p.alt}
                <span className="block text-caption text-muted">
                  {p.title}, by {p.credit}
                </span>
              </span>
              <span className="text-caption text-ink-soft sm:text-right">
                {p.license}
                {" · "}
                <a href={p.source} className="text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700 inline-flex min-h-[44px] items-center">
                  source
                </a>
              </span>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-headline text-ink">Video</h2>
        <p className="mt-3 text-body text-ink-soft max-w-[62ch]">
          Video clips come from Mixkit under the{" "}
          <a href="https://mixkit.co/license/#videoFree" className="text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700">
            Mixkit Stock Video Free License
          </a>
          . The Business Central and Salesforce cards shown over them are our own illustrations with sample data, not
          screenshots of either product.
        </p>
        <ul className="mt-6 border-t border-ink">
          {Object.values(VIDEOS).map((v) => (
            <li key={v.src} className="py-4 border-b border-line grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
              <span className="text-body text-ink">{v.title}</span>
              <span className="text-caption text-ink-soft sm:text-right">
                Mixkit{" · "}
                <a href={v.source} className="text-brand-700 underline underline-offset-4 decoration-brand-300 hover:decoration-brand-700 inline-flex min-h-[44px] items-center">
                  source
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
