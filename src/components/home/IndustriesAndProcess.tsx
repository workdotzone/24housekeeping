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
    name: "How 24 Housekeeping's 4-Step Deep Cleaning Process Works in Mumbai",
    description:
      "Step-by-step mechanized home deep cleaning and corporate housekeeping workflow by 24 Housekeeping across Mumbai, Thane, Navi Mumbai, and Pune.",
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
      <section aria-labelledby="sectors-heading" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Residential &amp; Commercial Coverage
              </span>
              <h2
                id="sectors-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                Properties &amp; Industries We Serve Across Mumbai
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                From high-rise apartments and luxury villas to IT parks, clinics,
                and retail showrooms—our trained in-house crews bring
                surface-specific machines and eco-safe chemicals for every
                environment.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-navy/20 bg-brand-sky-light px-4 py-2.5 text-sm font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary transition-colors"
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
                  className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-md"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-navy via-brand-sky to-brand-primary"
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky-light text-brand-navy group-hover:bg-brand-primary group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-extrabold text-brand-navy group-hover:text-brand-primary transition-colors">
                      {sector.name}
                    </h3>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-neutral-600">
                    {sector.desc}
                  </p>
                  <div className="mt-4 border-t border-neutral-100 pt-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:text-brand-dark"
                    >
                      <span>Get Custom Plan</span>
                      <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: 4-Step Cleaning Process */}
      <section
        aria-labelledby="process-heading"
        className="bg-brand-navy py-16 text-white"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Standardized Quality Workflow
            </span>
            <h2
              id="process-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              How Our 4-Step Deep Cleaning Process Works
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sky-100 sm:text-base">
              Every booking follows a strict supervisor-monitored checklist so
              nothing—from ceiling corners to bathroom grout—is ever missed.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLEANING_PROCESS.map((item) => (
              <li
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-white/15 bg-white p-6 text-neutral-900 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-base font-extrabold text-white shadow-xs">
                    {item.step}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-sky">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-brand-navy">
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

      {/* Section 3: Why Choose Us */}
      <section
        aria-labelledby="why-us-heading"
        className="bg-brand-sky-light/50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/20 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <FiStar
                className="h-3.5 w-3.5 fill-brand-accent text-brand-accent"
                aria-hidden="true"
              />
              <span>The 24 Housekeeping Advantage</span>
            </span>
            <h2
              id="why-us-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Why 10,000+ Mumbai Clients Trust 24 Housekeeping
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
              Unlike aggregator apps that send unverified freelancers, we operate
              our own trained, background-checked housekeeping teams with
              industrial-grade equipment.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-6 shadow-xs hover:border-l-brand-primary hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <FiCheckCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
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

          {/* 100% Done Right Promise CTA Strip */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-brand-navy/15 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                100% On-Spot Re-Clean Guarantee
              </p>
              <h3 className="mt-1 text-xl font-extrabold text-brand-navy">
                Need Same-Day Deep Cleaning or a Monthly Corporate AMC?
              </h3>
              <p className="mt-1.5 text-sm text-neutral-600">
                Speak directly with our Mumbai operations supervisor for an
                instant, transparent quote with zero hidden charges.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-brand-dark transition-colors"
              >
                <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-navy px-5 py-3 text-sm font-bold text-white hover:bg-brand-navy-dark transition-colors"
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