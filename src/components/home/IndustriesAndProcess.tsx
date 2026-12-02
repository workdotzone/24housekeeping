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
    name: `How ${SITE.name}'s 4-Step Deep Cleaning Process Works in Mumbai`,
    description: `Step-by-step mechanized home deep cleaning and corporate housekeeping workflow by ${SITE.name} across Mumbai, Thane, Navi Mumbai, and Pune.`,
    step: CLEANING_PROCESS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.title,
      text: item.desc,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Section 1: Properties & Industries We Serve */}
      <section
        aria-labelledby="sectors-heading"
        className="border-t border-neutral-200 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <span
                  className="h-0.5 w-6 rounded-full bg-brand-primary"
                  aria-hidden="true"
                />
                <span>Residential &amp; Commercial Coverage</span>
              </div>
              <h2
                id="sectors-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                Properties &amp; Industries We Serve Across Mumbai
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                From high-rise apartments and luxury villas to IT parks,
                hospitals, and retail showrooms—our trained in-house crews bring
                surface-specific machines and eco-safe chemicals for every
                environment.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
            >
              <span>Request Site Inspection</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS_SERVED.map((sector, idx) => {
              const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
              return (
                <article
                  key={sector.name}
                  className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-extrabold text-brand-navy transition-colors group-hover:text-brand-primary">
                        {sector.name}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                      {sector.desc}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-neutral-100 pt-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy transition-colors group-hover:text-brand-primary"
                    >
                      <span>Get Custom Plan</span>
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
      </section>

      {/* Section 2: 4-Step Standardized Cleaning Process */}
      <section
        aria-labelledby="process-heading"
        className="bg-brand-navy py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Standardized Quality Workflow
            </span>
            <h2
              id="process-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              How Our 4-Step Deep Cleaning Process Works
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Every booking follows a strict supervisor-monitored checklist so
              nothing—from ceiling corners to bathroom grout—is ever missed.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLEANING_PROCESS.map((item) => (
              <li
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-white/10 bg-white p-6 text-neutral-900 shadow-lg transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-base font-extrabold text-white shadow-xs">
                    0{item.step}
                  </span>
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-neutral-600">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 3: Why Choose 24housekeeping */}
      <section
        aria-labelledby="why-us-heading"
        className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/25 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <FiStar
                className="h-3.5 w-3.5 fill-brand-primary text-brand-primary"
                aria-hidden="true"
              />
              <span>The {SITE.name} Advantage</span>
            </span>
            <h2
              id="why-us-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Why 10,000+ Mumbai Clients Trust {SITE.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Unlike aggregator apps that send unverified freelancers, we
              operate our own trained, police-verified housekeeping teams with
              industrial-grade equipment.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all hover:border-brand-primary/40 hover:shadow-md"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-primary">
                    <FiCheckCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-brand-navy sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 100% On-Spot Re-Clean Guarantee Strip */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>100% On-Spot Re-Clean Guarantee</span>
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-brand-navy sm:text-2xl">
                Need Same-Day Deep Cleaning or a Monthly Corporate AMC?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Speak directly with our Mumbai operations supervisor for a fast,
                transparent site estimate with zero hidden charges.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-dark"
              >
                <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>

              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
              >
                <FaWhatsapp
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-navy-dark"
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