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

const PROTOCOL_GUARANTEES = [
  {
    icon: FiAward,
    title: "Industrial Machinery",
    desc: "Single-disc scrubbers, HEPA vacuums & steam sanitizers.",
  },
  {
    icon: FiShield,
    title: "Police-Verified Crew",
    desc: "Background-checked, uniformed in-house staff with ID.",
  },
  {
    icon: FiClock,
    title: "24/7 Slot Flexibility",
    desc: "Same-day, weekend & night-shift service availability.",
  },
];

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

  const featuredService = services[0] || null;
  const remainingServices = services.slice(1);

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE.name} Housekeeping & Deep Cleaning Services in Mumbai, Thane, Navi Mumbai & Pune`,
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

      {/* 1. Split Hygiene Protocol & AEO Answer Block */}
      <section
        aria-labelledby="aeo-included-heading"
        className="border-b border-neutral-200 bg-neutral-50 py-12 lg:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-8 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Service Scope &amp; Hygiene Standard</span>
              </span>

              <h2
                id="aeo-included-heading"
                className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-brand-navy sm:text-3xl"
              >
                What is included in {SITE.name}&apos;s deep cleaning service?
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Every residential deep clean and commercial housekeeping visit
                includes mechanized floor scrubbing, kitchen and chimney oil
                degreasing, bathroom hard-water descaling, glass and window
                track detailing, and eco-safe surface sanitization across{" "}
                <strong className="font-bold text-brand-navy">
                  Mumbai, Thane, Navi Mumbai &amp; Pune
                </strong>
                .
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-bold text-brand-navy">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-brand-primary hover:underline"
                >
                  <span>Compare All Cleaning Packages</span>
                  <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <span className="text-neutral-300" aria-hidden="true">
                  |
                </span>
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-1.5 text-brand-navy hover:text-brand-primary"
                >
                  <span>Read Cleaning Checklist &amp; FAQs</span>
                  <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
              {PROTOCOL_GUARANTEES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-neutral-200/80 bg-neutral-50 p-4 transition-colors hover:border-brand-primary/40 hover:bg-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-brand-navy">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Services Showcase (Featured Lead Card + Numbered Grid) */}
      <section
        aria-labelledby="services-grid-heading"
        className="bg-white py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-primary">
                <span
                  className="h-1 w-6 rounded-full bg-brand-primary"
                  aria-hidden="true"
                />
                <span>Specialized Services ({services.length})</span>
              </span>
              <h2
                id="services-grid-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                Housekeeping &amp; Deep Cleaning Services in Mumbai
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Tailored cleaning workflows for homes, apartments, villas,
                offices, hospitals, and commercial facilities.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-navy px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-brand-primary"
            >
              <span>View Full Service Directory</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {services.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-12 text-center text-sm text-neutral-500">
              No active services found. Add services from{" "}
              <strong className="text-brand-navy">/admin/services</strong> to
              display them here.
            </div>
          ) : (
            <div className="space-y-8">
              {/* Featured Lead Service Card */}
              {featuredService && (
                <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50/60 shadow-xs transition-all duration-300 hover:border-brand-primary/40 hover:shadow-xl lg:grid-cols-12">
                  <Link
                    href={featuredService.slug}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-neutral-100 lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
                  >
                    <Image
                      src={featuredService.image}
                      alt={featuredService.imageAlt}
                      fill
                      unoptimized={featuredService.image.startsWith("http")}
                      quality={85}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
                          {featuredService.category}
                        </span>
                        <span className="text-xs font-extrabold tracking-widest text-neutral-400">
                          01 • FEATURED
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-extrabold leading-snug text-brand-navy transition-colors group-hover:text-brand-primary">
                        <Link href={featuredService.slug}>
                          {featuredService.title}
                        </Link>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                        {featuredService.summary}
                      </p>

                      {featuredService.highlights.length > 0 && (
                        <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-neutral-100 pt-5 text-xs font-semibold text-neutral-700 sm:grid-cols-2 sm:text-sm">
                          {featuredService.highlights.slice(0, 4).map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <FiCheckCircle
                                className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-5">
                      <Link
                        href={featuredService.slug}
                        className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-dark sm:text-sm"
                      >
                        <span>Explore {featuredService.title}</span>
                        <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <Link
                        href="/contact"
                        className="rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-navy hover:text-white"
                      >
                        Request Estimate
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Remaining Services Grid */}
              {remainingServices.length > 0 && (
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {remainingServices.map((service, idx) => {
                    const cardNumber = String(idx + 2).padStart(2, "0");
                    return (
                      <article
                        key={service.id}
                        className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-xl"
                      >
                        <div>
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
                          </Link>

                          <div className="p-6 pb-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-full bg-brand-light px-3 py-1 text-[11px] font-bold text-brand-primary">
                                {service.category}
                              </span>
                              <span className="text-xs font-extrabold text-neutral-400">
                                {cardNumber}
                              </span>
                            </div>

                            <h3 className="mt-3.5 text-lg font-extrabold leading-snug text-brand-navy transition-colors group-hover:text-brand-primary">
                              <Link href={service.slug}>{service.title}</Link>
                            </h3>

                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                              {service.summary}
                            </p>

                            {service.highlights.length > 0 && (
                              <ul className="mt-4 space-y-2 border-t border-neutral-100 pt-4 text-xs font-medium text-neutral-700">
                                {service.highlights.slice(0, 3).map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-2"
                                  >
                                    <FiCheckCircle
                                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary"
                                      aria-hidden="true"
                                    />
                                    <span className="line-clamp-1">
                                      {point}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-neutral-100 px-6 py-4">
                          <Link
                            href={service.slug}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy transition-colors hover:text-brand-primary"
                          >
                            <span>View Service Checklist</span>
                            <FiArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>

                          <Link
                            href="/contact"
                            className="rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
                          >
                            Get Quote
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. Custom Consultation & AMC Callout Band */}
      <section
        aria-labelledby="custom-plan-heading"
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6"
      >
        <div className="rounded-3xl border border-brand-navy/15 bg-brand-navy px-6 py-10 text-white shadow-lg sm:px-10 sm:py-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Tailored Residential &amp; Commercial Plans
              </span>
              <h2
                id="custom-plan-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                Need a Custom Housekeeping Plan or Monthly Office AMC?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                Get a free site assessment and customized cleaning schedule from
                our operations supervisor across Mumbai, Thane, Navi Mumbai, and
                Pune.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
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
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-brand-navy"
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