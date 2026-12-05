import Link from "next/link";
import {
  FiHome,
  FiBriefcase,
  FiShield,
  FiCheckCircle,
  FiPhoneCall,
  FiArrowRight,
  FiAward,
  FiLayers,
  FiTool,
  FiStar,
  FiMapPin,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import {
  SECTORS_SERVED,
  CLEANING_PROCESS,
  WHY_CHOOSE_US,
} from "@/data/homeData";

const SECTOR_ICONS = [
  FiHome,
  FiBriefcase,
  FiShield,
  FiLayers,
  FiTool,
  FiAward,
];

export default function IndustriesAndProcess() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How ${SITE.name}'s 4-Step Deep Cleaning Process Works in Mumbai, Thane, Navi Mumbai & Pune`,
    description: `Step-by-step mechanized home deep cleaning and corporate housekeeping workflow by ${SITE.name} across Mumbai, Thane, Navi Mumbai, and Pune.`,
    step: CLEANING_PROCESS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.title,
      text: item.desc,
    })),
  };

  const sectorsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Residential & Commercial Properties Served by ${SITE.name}`,
    numberOfItems: SECTORS_SERVED.length,
    itemListElement: SECTORS_SERVED.map((sector, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: sector.name,
      description: sector.desc,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([howToSchema, sectorsSchema]),
        }}
      />

      {/* Section 1: Asymmetric Sticky Editorial + 2-Column Sectors Grid */}
      <section
        aria-labelledby="sectors-heading"
        className="border-t border-neutral-200 bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Sticky Intro Column */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                  <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Residential &amp; Commercial</span>
                </span>

                <h2
                  id="sectors-heading"
                  className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-3xl"
                >
                  Properties &amp; Industries We Serve Across Mumbai
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  From occupied apartments and luxury villas to IT parks,
                  clinics, and retail showrooms—our trained in-house crews bring
                  surface-specific machines and eco-safe chemicals across{" "}
                  <strong className="font-bold text-brand-navy">
                    Mumbai, Thane, Navi Mumbai &amp; Pune
                  </strong>
                  .
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-dark sm:text-sm"
                  >
                    <span>Request Site Inspection</span>
                    <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/locations"
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary sm:text-sm"
                  >
                    <span>Service Areas</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Compact 2-Column Bento Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {SECTORS_SERVED.map((sector, idx) => {
                const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
                return (
                  <article
                    key={sector.name}
                    className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50/60 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:bg-white hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-primary shadow-2xs ring-1 ring-neutral-200/80 transition-colors group-hover:bg-brand-primary group-hover:text-white group-hover:ring-brand-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-extrabold text-neutral-400">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-3.5 text-base font-extrabold text-brand-navy transition-colors group-hover:text-brand-primary sm:text-lg">
                        {sector.name}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                        {sector.desc}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-neutral-200/70 pt-3">
                      <span className="text-[11px] font-semibold text-neutral-500">
                        Tailored hygiene checklist
                      </span>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary transition-colors hover:text-brand-dark"
                      >
                        <span>Get Plan</span>
                        <FiArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Light Connected 4-Step Deep Cleaning Workflow */}
      <section
        aria-labelledby="process-heading"
        className="border-y border-neutral-200 bg-neutral-50 py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Standardized Quality Workflow
              </span>
              <h2
                id="process-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                How Our 4-Step Deep Cleaning Process Works
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Every residential and corporate booking follows a strict
                supervisor-monitored checklist from arrival to final sign-off.
              </p>
            </div>

            <Link
              href="/faq"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary sm:text-sm"
            >
              <span>View Pre-Cleaning Checklist</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative mt-10">
            {/* Subtle Desktop Connecting Line */}
            <div
              className="pointer-events-none absolute top-7 right-12 left-12 hidden h-0.5 bg-gradient-to-r from-brand-primary/30 via-brand-primary/60 to-brand-primary/30 lg:block"
              aria-hidden="true"
            />

            <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CLEANING_PROCESS.map((item) => (
                <li
                  key={item.step}
                  className="relative flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-md sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-sm font-extrabold text-white shadow-xs">
                        0{item.step}
                      </span>
                      <span className="rounded-full bg-brand-light px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                        Step {item.step}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-extrabold text-brand-navy sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 border-t border-neutral-100 pt-3 text-xs font-bold text-brand-primary">
                    <FiCheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Supervisor verified</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose Us + Light Emerald Guarantee Strip */}
      <section
        aria-labelledby="why-us-heading"
        className="border-b border-neutral-200 bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiStar
                  className="h-3.5 w-3.5 fill-brand-primary text-brand-primary"
                  aria-hidden="true"
                />
                <span>The {SITE.name} Advantage</span>
              </span>
              <h2
                id="why-us-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                Why 10,000+ Mumbai Clients Trust {SITE.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Unlike aggregator apps that send unverified freelancers, we
                operate trained, police-verified in-house housekeeping teams
                with commercial-grade machinery.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-brand-primary hover:text-brand-dark sm:text-sm"
            >
              <span>Explore All Services</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-primary bg-neutral-50/50 p-5 transition-all hover:bg-white hover:shadow-md sm:p-6"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
                    <FiCheckCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-brand-navy sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Light Emerald-Tinted Guarantee CTA Strip (Zero Black/Charcoal) */}
          <div className="mt-8 grid grid-cols-1 items-center gap-6 rounded-3xl border border-brand-primary/25 bg-brand-light/60 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary shadow-2xs">
                <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>100% On-Spot Re-Clean Guarantee</span>
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-brand-navy sm:text-2xl">
                Need Same-Day Deep Cleaning or a Monthly Corporate AMC?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
                Speak directly with our Mumbai operations supervisor for a fast,
                transparent site estimate across Mumbai, Thane, Navi Mumbai, and
                Pune.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-brand-dark sm:text-sm"
              >
                <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>

              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-3 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:text-brand-primary sm:text-sm"
              >
                <FaWhatsapp
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-brand-navy-dark sm:text-sm"
              >
                <span>Book Online</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}