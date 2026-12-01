import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiMapPin,
  FiPhoneCall,
  FiCheckCircle,
  FiArrowRight,
  FiHelpCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import LocationItem from "@/models/LocationItem";
import ServiceItem from "@/models/ServiceItem";
import { getScopedFaqs } from "@/lib/faqStore";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  await connectMongo();
  const location = await LocationItem.findOne({
    slug: city.toLowerCase(),
    isActive: true,
  }).lean();

  if (!location) return { title: "Location Not Found" };

  return {
    title:
      location.metaTitle ||
      `Housekeeping Services in ${location.name} | 24 Housekeeping`,
    description: location.metaDescription || location.heroSummary,
    alternates: { canonical: `${SITE.domain}/locations/${location.slug}` },
  };
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { city } = await params;
  await connectMongo();

  const location = await LocationItem.findOne({
    slug: city.toLowerCase(),
    isActive: true,
  }).lean();

  if (!location) notFound();

  const [services, otherLocations, locationFaqs] = await Promise.all([
    ServiceItem.find({ isActive: true }).sort({ order: 1 }).lean(),
    LocationItem.find({ isActive: true, slug: { $ne: location.slug } })
      .sort({ order: 1 })
      .limit(8)
      .lean(),
    getScopedFaqs({ scope: "location", slug: location.slug }),
  ]);

  return (
    <>
      <section className="border-b border-neutral-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-xs font-medium text-neutral-600">
            <Link href="/" className="hover:text-brand-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/locations" className="hover:text-brand-primary">Locations</Link>
            <span className="mx-2">/</span>
            <span className="font-bold text-brand-navy">{location.name}</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold text-brand-primary">
              <FiMapPin className="h-3.5 w-3.5" />
              {location.region} • {location.responseTime}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-brand-navy sm:text-4xl">
              Home Deep Cleaning &amp;{" "}
              <span className="text-brand-primary">
                Housekeeping Services in {location.name}
              </span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
              {location.heroSummary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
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

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section className="rounded-2xl border border-brand-navy/15 border-l-4 border-l-brand-navy bg-brand-sky-light/60 p-6">
            <h2 className="text-xl font-extrabold text-brand-navy">
              Why Choose 24 Housekeeping in {location.name}?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              {location.localInsight}
            </p>
          </section>

          {location.nearbyLocalities?.length > 0 && (
            <section>
              <h2 className="text-2xl font-extrabold text-brand-navy">
                Localities Covered Around {location.name}
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {location.nearbyLocalities.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-brand-navy"
                  >
                    <FiCheckCircle className="h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {services.length > 0 && (
            <section>
              <h2 className="text-2xl font-extrabold text-brand-navy">
                Services Available in {location.name}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {services.map((s) => (
                  <article
                    key={String(s._id)}
                    className="rounded-xl border border-neutral-200 bg-white p-5 shadow-xs"
                  >
                    <span className="rounded-md bg-brand-light px-2.5 py-0.5 text-xs font-bold text-brand-primary">
                      {s.price}
                    </span>
                    <h3 className="mt-2.5 text-base font-extrabold text-brand-navy">
                      <Link
                        href={
                          s.slug.startsWith("/services/")
                            ? s.slug
                            : `/services/${s.slug}`
                        }
                        className="hover:text-brand-primary"
                      >
                        {s.title} in {location.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-xs text-neutral-600">{s.summary}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {locationFaqs.length > 0 && (
            <section>
              <div className="flex items-center gap-2">
                <FiHelpCircle className="h-5 w-5 text-brand-primary" />
                <h2 className="text-2xl font-extrabold text-brand-navy">
                  {location.name} FAQs
                </h2>
              </div>
              <div className="mt-5 space-y-3">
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
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-4">
          {otherLocations.length > 0 && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <h3 className="text-base font-extrabold text-brand-navy">
                Other Service Locations
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {otherLocations.map((other) => (
                  <li key={String(other._id)}>
                    <Link
                      href={`/locations/${other.slug}`}
                      className="flex items-center gap-1.5 rounded-lg border border-neutral-100 px-3 py-2 font-semibold text-neutral-700 hover:border-brand-primary hover:text-brand-navy"
                    >
                      <FiArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                      <span className="truncate">{other.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}