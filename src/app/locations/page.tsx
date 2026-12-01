import type { Metadata } from "next";
import Link from "next/link";
import {
  FiMapPin,
  FiArrowRight,
  FiPhoneCall,
  FiClock,
  FiHelpCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import LocationItem from "@/models/LocationItem";
import { getScopedFaqs } from "@/lib/faqStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Housekeeping & Deep Cleaning Service Areas in Mumbai, Thane, Navi Mumbai & Pune | 24 Housekeeping",
  description:
    "Find 24 Housekeeping's home deep cleaning, sofa shampooing, and corporate housekeeping services near you.",
  alternates: { canonical: `${SITE.domain}/locations` },
};

export default async function LocationsPage() {
  await connectMongo();
  const [locations, locationFaqs] = await Promise.all([
    LocationItem.find({ isActive: true }).sort({ order: 1, createdAt: -1 }).lean(),
    getScopedFaqs({ scope: "location", slug: "all" }),
  ]);

  return (
    <>
      <section className="border-b border-neutral-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-navy">
                <FiMapPin className="h-3.5 w-3.5 text-brand-primary" />
                <span>{locations.length} Active Service Locations</span>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold text-brand-navy sm:text-4xl">
                Areas We Serve Across{" "}
                <span className="text-brand-primary">
                  Mumbai, Thane, Navi Mumbai &amp; Pune
                </span>
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 text-sm font-bold text-white hover:bg-brand-dark"
              >
                <FiPhoneCall className="h-4 w-4" />
                <span>Call {SITE.phone}</span>
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-brand-navy px-5 py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-navy hover:text-white"
              >
                <FaWhatsapp className="h-4 w-4 text-brand-primary" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        {locations.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
            No locations added yet. Add locations from{" "}
            <Link href="/admin/locations" className="font-bold text-brand-primary underline">
              /admin/locations
            </Link>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((loc) => (
              <article
                key={String(loc._id)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-md bg-brand-light px-2.5 py-1 font-bold text-brand-primary">
                      <FiMapPin className="h-3.5 w-3.5" />
                      {loc.region}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand-navy">
                      <FiClock className="h-3.5 w-3.5 text-brand-sky" />
                      {loc.responseTime}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-extrabold text-brand-navy group-hover:text-brand-primary">
                    <Link href={`/locations/${loc.slug}`}>
                      Housekeeping in {loc.name}
                    </Link>
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {loc.heroSummary}
                  </p>

                  {loc.nearbyLocalities?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {loc.nearbyLocalities.slice(0, 5).map((area) => (
                        <span
                          key={area}
                          className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-xs font-medium text-neutral-700"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-primary"
                  >
                    <span>Explore {loc.name}</span>
                    <FiArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-lg bg-brand-light px-3 py-1.5 text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-white"
                  >
                    Book Slot
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {locationFaqs.length > 0 && (
        <section className="border-t border-neutral-200 bg-neutral-50 py-14">
          <div className="mx-auto max-w-5xl px-4">
            <div className="flex items-center gap-2">
              <FiHelpCircle className="h-5 w-5 text-brand-primary" />
              <h2 className="text-2xl font-extrabold text-brand-navy">
                Location Coverage FAQs
              </h2>
            </div>
            <div className="mt-6 space-y-3">
              {locationFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-5 open:border-l-brand-primary"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-navy">
                    <span>{faq.question}</span>
                    <span className="text-xl font-bold text-brand-primary group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-neutral-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}