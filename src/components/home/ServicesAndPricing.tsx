import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheckCircle,
  FiShield,
  FiPhoneCall,
  FiAward,
  FiClock,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import ServiceItem from "@/models/ServiceItem";

export default async function ServicesAndPricing() {
  await connectMongo();
  const dbServices = await ServiceItem.find({ isActive: true })
    .sort({ order: 1, createdAt: -1 })
    .lean();

  const services = dbServices.map((s) => ({
    id: String(s._id),
    slug: s.slug.startsWith("/services/") ? s.slug : `/services/${s.slug}`,
    title: s.title,
    category: s.category || "Residential",
    summary: s.summary,
    image: s.image || "/service1.png",
    imageAlt: s.imageAlt || `${s.title} by ${SITE.name} in Mumbai`,
    highlights: Array.isArray(s.highlights) ? s.highlights : [],
  }));

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE.name} Housekeeping & Deep Cleaning Services`,
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        url: `${SITE.domain}${service.slug}`,
        image: service.image.startsWith("http")
          ? service.image
          : `${SITE.domain}${service.image}`,
        provider: {
          "@type": "LocalBusiness",
          name: SITE.name,
          telephone: SITE.phone,
          url: SITE.domain,
        },
        areaServed: ["Mumbai", "Thane", "Navi Mumbai", "Pune"],
      },
    })),
  };

  return (
    <>
      {services.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
        />
      )}

      {/* 1. Executive AEO Service Overview Bar */}
      <section
        aria-labelledby="aeo-included-heading"
        className="mx-auto max-w-7xl px-4 pt-12 pb-4 sm:px-6"
      >
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Standardized Hygiene Protocol</span>
              </div>
              <h2
                id="aeo-included-heading"
                className="mt-3 text-xl font-extrabold tracking-tight text-brand-navy sm:text-2xl"
              >
                What is included in {SITE.name}&apos;s deep cleaning service?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Every residential and commercial assignment covers mechanized
                floor scrubbing, kitchen and chimney degreasing, bathroom
                hard-water descaling, glass and grill detailing, and
                hospital-grade eco-safe sanitization.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              <div className="flex items-center gap-3 rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
                  <FiAward className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-brand-navy">
                    Commercial-Grade Machines
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    Single-disc scrubbers &amp; HEPA vacuums
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
                  <FiShield className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-brand-navy">
                    Police-Verified In-House Crew
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    Uniformed, trained &amp; supervised teams
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
                  <FiClock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-brand-navy">
                    24/7 Flexible Scheduling
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    Same-day, weekend &amp; night-shift slots
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Premium Dynamic Services Catalog */}
      <section
        aria-labelledby="services-grid-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <span
                className="h-0.5 w-6 rounded-full bg-brand-primary"
                aria-hidden="true"
              />
              <span>Our Services</span>
            </div>
            <h2
              id="services-grid-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Comprehensive Housekeeping &amp; Deep Cleaning Solutions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
              From daily facility maintenance to intensive residential deep
              cleaning across Mumbai, Thane, Navi Mumbai, and Pune.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
          >
            <span>Explore All Services</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {services.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-12 text-center text-sm text-neutral-500">
            No active services found. Add services from{" "}
            <strong>/admin/services</strong> to display them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-xl"
              >
                <Link
                  href={service.slug}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-neutral-100"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    unoptimized={service.image.startsWith("http")}
                    quality={85}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40"
                    aria-hidden="true"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-brand-navy shadow-xs backdrop-blur-xs">
                    {service.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-extrabold leading-snug text-brand-navy transition-colors group-hover:text-brand-primary">
                      <Link href={service.slug}>{service.title}</Link>
                    </h3>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                      {service.summary}
                    </p>

                    {service.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-neutral-100 pt-4 text-xs font-medium text-neutral-700">
                        {service.highlights.slice(0, 3).map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <FiCheckCircle
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary"
                              aria-hidden="true"
                            />
                            <span className="line-clamp-1">{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
                    <Link
                      href={service.slug}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy transition-colors hover:text-brand-primary"
                    >
                      <span>View Checklist</span>
                      <FiArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      href="/contact"
                      className="rounded-full bg-brand-light px-4 py-1.5 text-xs font-bold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 3. Executive Custom Consultation CTA (No Static Pricing Clutter) */}
      <section
        aria-labelledby="custom-plan-heading"
        className="mx-auto max-w-7xl px-4 pb-14 sm:px-6"
      >
        <div className="relative overflow-hidden rounded-3xl bg-brand-navy px-6 py-10 text-white shadow-lg sm:px-10 sm:py-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Tailored Cleaning &amp; AMC Plans
              </span>
              <h2
                id="custom-plan-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Need a Custom Housekeeping Plan for Your Home or Facility?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                Speak with our operations supervisor for a free site assessment
                and tailored service schedule across Mumbai, Thane, Navi Mumbai,
                and Pune.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-brand-dark"
              >
                <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-brand-navy"
              >
                <FaWhatsapp
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}