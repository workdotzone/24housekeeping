import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle, FiShield } from "react-icons/fi";
import { SITE } from "@/config/site";
import { PRICING_TABLE } from "@/data/homeData";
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
    price: s.price,
    summary: s.summary,
    image: s.image || "/service1.png",
    imageAlt: s.imageAlt || `${s.title} by ${SITE.name}`,
    highlights: Array.isArray(s.highlights) ? s.highlights : [],
  }));

  return (
    <>
      <section aria-labelledby="aeo-included-heading" className="mx-auto max-w-7xl px-4 pt-12 pb-6">
        <div className="rounded-2xl border border-brand-navy/15 border-l-4 border-l-brand-navy bg-brand-sky-light p-6 shadow-xs sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
            <FiShield className="h-4 w-4" aria-hidden="true" />
            <span>Quick Service Overview</span>
          </div>
          <h2 id="aeo-included-heading" className="mt-2 text-xl font-extrabold text-brand-navy sm:text-2xl">
            What is included in {SITE.name}&apos;s deep cleaning service?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
            {SITE.name}&apos;s deep cleaning covers mechanized floor scrubbing, kitchen and chimney degreasing, bathroom hard-water descaling, window and grill wiping, and hospital-grade surface sanitization.
          </p>
        </div>
      </section>

      <section aria-labelledby="services-grid-heading" className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              {services.length} Active Services
            </span>
            <h2 id="services-grid-heading" className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Our Housekeeping &amp; Deep Cleaning Services in Mumbai
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-navy/20 bg-white px-4 py-2.5 text-sm font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary transition-colors"
          >
            <span>Explore All Services</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {services.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
            No services added yet. Add services from <strong>/admin/services</strong> to display them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-lg"
              >
                <figure className="relative aspect-[16/10] w-full overflow-hidden bg-brand-sky-light">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    unoptimized={service.image.startsWith("http")}
                    quality={80}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span className="rounded-md bg-brand-navy/90 px-2.5 py-1 text-[11px] font-bold text-white">
                      {service.category}
                    </span>
                    <span className="rounded-md bg-brand-primary px-2.5 py-1 text-[11px] font-bold text-white">
                      {service.price}
                    </span>
                  </div>
                </figure>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-brand-navy group-hover:text-brand-primary transition-colors">
                      <Link href={service.slug}>{service.title}</Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{service.summary}</p>
                    {service.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-neutral-100 pt-3.5 text-xs font-medium text-neutral-700">
                        {service.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <FiCheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                    <Link href={service.slug} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-primary">
                      <span>View Checklist</span>
                      <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link href="/contact" className="rounded-lg bg-brand-light px-3 py-1.5 text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-white">
                      Book Now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="pricing-table-heading" className="border-y border-neutral-200 bg-brand-sky-light/60 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-brand-primary/20 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Upfront Rate Card
              </span>
              <h2 id="pricing-table-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
                Transparent Deep Cleaning Charges in Mumbai
              </h2>
            </div>
            <Link href="/contact" className="inline-flex shrink-0 items-center justify-center rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark">
              Get Exact Custom Quote
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-brand-navy/15 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-bold">Service Package</th>
                  <th scope="col" className="px-5 py-4 font-bold">Est. Duration</th>
                  <th scope="col" className="px-5 py-4 font-bold">Team Size</th>
                  <th scope="col" className="px-5 py-4 font-bold">Price Range (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-700">
                {PRICING_TABLE.map((row) => (
                  <tr key={row.property} className="odd:bg-white even:bg-neutral-50/70">
                    <td className="px-5 py-4 font-bold text-brand-navy">{row.property}</td>
                    <td className="px-5 py-4">{row.duration}</td>
                    <td className="px-5 py-4">{row.crew}</td>
                    <td className="px-5 py-4 font-extrabold text-brand-primary">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}