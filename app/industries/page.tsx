import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CTABanner from "@/components/ui/CTABanner";
import PhotoFigure from "@/components/ui/PhotoFigure";
import { PHOTOS, type Photo } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Business Central for food manufacturers and distributors, manufacturers and machine shops, and wholesale distributors: lot tracking, catch weights, allergens, routings, EDI and landed cost.",
  alternates: { canonical: "https://erpbizapps.com/industries" },
};

type Industry = { id: string; name: string; photo: Photo; intro: string; points: string[]; fromWork: string };

const industries: Industry[] = [
  {
    id: "food",
    name: "Food manufacturing and distribution",
    photo: PHOTOS["order-picking"],
    intro: "Food companies need traceability first: which lot went to which customer, and how fast it can be recalled.",
    points: [
      "Lot tracking with expiration dates, from receipt through production to shipment",
      "Catch weights, where the invoiced weight differs from the ordered quantity",
      "Allergens on items, with printed allergen labels",
      "Quality checks and food-safety control points recorded against lots",
      "Customer rebates, marketing allowances and cash discounts",
      "EDI with grocery and food-service customers",
    ],
    fromWork: "Our food clients include a prepared-foods manufacturer, a meat processor and a food distributor.",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    photo: PHOTOS["machine-shop"],
    intro: "Manufacturers need Business Central Premium for production orders, so we start by checking what the licence must cover.",
    points: [
      "Production BOMs and routings, with costs rolled up from them",
      "Production orders planned from sales orders and forecasts",
      "Serial and lot tracking on finished goods",
      "Standard or average costing, and the month-end variance that follows",
      "Subcontracting and outside processing",
    ],
    fromWork: "Recent work includes an industrial equipment dealer with serial-numbered inventory and a meat processor with daily production schedules.",
  },
  {
    id: "distribution",
    name: "Wholesale distribution",
    photo: PHOTOS["distribution-aisle"],
    intro: "Distributors live on margin, fill rate and how quickly an order turns into an invoice.",
    points: [
      "Multiple warehouses, bins, and basic or advanced pick and put-away",
      "Landed cost through item charges for freight and duty",
      "Price lists, discounts and customer-specific pricing",
      "Drop shipments and special orders",
      "Credit holds and collections",
      "EDI, Shopify and Salesforce for order intake",
    ],
    fromWork: "Recent work includes credit holds, commissions and expense allocation for distributors.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
      <section className="container-wide pt-6 pb-section-sm">
        <h1 className="text-display-sm md:text-display text-ink max-w-[18ch]">Industries we work in</h1>
        <p className="mt-5 text-body-lg text-ink-soft max-w-[60ch]">
          Most of our clients make, store or move physical goods. These are the Business Central areas that matter
          most in each.
        </p>
      </section>

      {industries.map((ind, i) => (
        <section key={ind.id} id={ind.id} className={`py-section-sm ${i % 2 === 1 ? "bg-wash border-y border-line" : ""}`} aria-labelledby={`${ind.id}-title`}>
          <div className="container-wide grid gap-10 lg:grid-cols-12 lg:items-start">
            <PhotoFigure
              photo={ind.photo}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2 lg:col-start-8" : ""}`}
              imgClassName="aspect-[4/3]"
            />
            <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
              <h2 id={`${ind.id}-title`} className="text-headline text-ink">{ind.name}</h2>
              <p className="mt-3 text-body-lg text-ink-soft max-w-[56ch]">{ind.intro}</p>
              <ul className="mt-6 border-t border-ink">
                {ind.points.map((pt) => (
                  <li key={pt} className="py-3 border-b border-line text-body text-ink">{pt}</li>
                ))}
              </ul>
              <p className="mt-5 text-caption text-muted max-w-[56ch]">{ind.fromWork}</p>
            </div>
          </div>
        </section>
      ))}

      <CTABanner title="Not one of these?" subtitle="Tell us what you make or sell. We'll tell you whether Business Central fits." />
    </>
  );
}
