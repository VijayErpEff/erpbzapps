import Link from "next/link";
import { PRODUCTS } from "@/lib/constants";

/**
 * Our own apps, kept deliberately small on the homepage: consulting is the
 * main work, the apps are what came out of it. One ruled row per app.
 */
export default function ProductsBand() {
  return (
    <section className="container-wide py-section-sm" aria-labelledby="products-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <h2 id="products-title" className="text-headline text-ink max-w-[20ch]">
            We also build Business Central apps
          </h2>
          <p className="mt-3 text-body text-ink-soft max-w-[40ch]">
            For gaps we kept running into on client projects. Both are being prepared for Microsoft AppSource.
          </p>
        </div>

        <ul className="lg:col-span-7 lg:col-start-6 border-t border-ink">
          {PRODUCTS.map((p) => (
            <li key={p.href} className="border-b border-line">
              <Link
                href={p.href}
                className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 min-h-[44px] -mx-3 px-3 rounded-md hover:bg-wash active:bg-line/40 transition-colors duration-fast"
              >
                <span>
                  <span className="block font-semibold text-ink group-hover:text-brand-700 transition-colors duration-fast">
                    {p.name}
                  </span>
                  <span className="block text-caption text-ink-soft mt-1">{p.brief}</span>
                </span>
                <span aria-hidden="true" className="text-brand-700 transition-transform duration-fast ease-out group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
