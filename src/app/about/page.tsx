import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FiPhoneCall,
  FiMapPin,
  FiMail,
  FiArrowRight,
  FiCheckCircle,
  FiXCircle,
  FiShield,
  FiStar,
  FiClock,
  FiAward,
  FiUsers,
  FiHelpCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import { HOME_STATS, TESTIMONIALS, SERVICE_AREAS } from "@/data/homeData";

export const metadata: Metadata = {
  title: "About 24 Housekeeping | Home Deep Cleaning & Office AMC in Mumbai",
  description:
    "Know how 24 Housekeeping operates from Dahisar East, Mumbai. 100% in-house police-verified cleaners, commercial scrubbers, eco-safe chemicals & supervisor-led audits across Mumbai, Thane, Navi Mumbai & Pune.",
  alternates: { canonical: `${SITE.domain}/about` },
  openGraph: {
    title: "About 24 Housekeeping | Mumbai's In-House Cleaning & Housekeeping Team",
    description:
      "In-house trained crew, commercial cleaning machinery, and transparent deep cleaning across Mumbai, Thane, Navi Mumbai, Palghar & Pune.",
    url: `${SITE.domain}/about`,
    type: "website",
    images: [{ url: `${SITE.domain}/banner.png`, width: 1200, height: 630 }],
  },
};

const EQUIPMENT_LIST = [
  {
    item: "Single-Disc Rotary Scrubbers",
    use: "Removes embedded floor grime, grout dirt, and construction residue from vitrified tiles and granite without scratching.",
  },
  {
    item: "Wet & Dry HEPA Vacuum Cleaners",
    use: "Extracts fine dust mites from fabric sofas, carpets, curtains, sliding window tracks, and false-ceiling corners.",
  },
  {
    item: "High-Temperature Steam Sanitizers",
    use: "Dissolves stubborn kitchen chimney grease and sanitizes bathroom fittings without relying on harsh acids.",
  },
  {
    item: "pH-Neutral & Non-Acidic Agents",
    use: "Surface-tested solutions safe for Italian marble, wooden laminates, chrome taps, kids, elders, and pets.",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Workforce Model",
    us: "100% Full-Time In-House Payroll Staff",
    others: "Random Daily-Wage Freelancers",
  },
  {
    feature: "Background & Security",
    us: "Government ID KYC + Police Verification",
    others: "Minimal or No Local Verification",
  },
  {
    feature: "Chemicals Used",
    us: "Biodegradable, Non-Acidic & Surface-Safe",
    others: "Cheap Local Acid That Damages Taps & Marble",
  },
  {
    feature: "Equipment Quality",
    us: "Commercial Single-Disc Scrubbers & HEPA Vacuums",
    others: "Basic Household Mops & Buckets",
  },
  {
    feature: "Pricing Transparency",
    us: "Upfront Fixed Quote — Pay After Inspection",
    others: "Frequent Mid-Job Extra Charges",
  },
  {
    feature: "Quality Guarantee",
    us: "Supervisor Walkthrough + Free On-Spot Re-Clean",
    others: "No Accountability After Checkout",
  },
];

const VERIFICATION_STEPS = [
  {
    step: "01",
    title: "Identity & Police Verification",
    detail:
      "Every cleaner submits government ID KYC, local address proof, and undergoes police background verification before being assigned to any residential flat or office.",
  },
  {
    step: "02",
    title: "14-Day Surface & Chemical Training",
    detail:
      "New hires train on differentiating Italian marble, granite, ceramic, and wooden finishes so the wrong chemical is never used on an expensive surface.",
  },
  {
    step: "03",
    title: "Uniformed & Equipped Dispatch",
    detail:
      "Teams arrive in company uniform with ID cards for smooth MyGate and society security entry, carrying all machines and color-coded microfibre cloths.",
  },
  {
    step: "04",
    title: "On-Site Supervisor Walkthrough",
    detail:
      "Before packing up, the team lead walks through every room with you. Any missed corner or stain is re-cleaned on the spot at zero extra charge.",
  },
];

const ABOUT_FAQS_COL1 = [
  {
    question: "Where is 24 Housekeeping headquartered?",
    answer:
      "Our head office and central dispatch desk are located in Dahisar East, Mumbai, with active field teams deployed across Mumbai, Thane, Navi Mumbai, Palghar, and Pune.",
  },
  {
    question: "Are your cleaners full-time employees or freelancers?",
    answer:
      "100% of our cleaners and supervisors are on our direct company payroll. We do not outsource residential or corporate bookings to unverified daily-wage freelancers.",
  },
  {
    question: "How does 24 Housekeeping ensure safety inside my home?",
    answer:
      "Every technician completes government ID KYC, local residence verification, and police background checks. Teams arrive in uniform with company IDs for smooth MyGate/society gate approval.",
  },
  {
    question: "Do you use acidic cleaners on marble or bathroom taps?",
    answer:
      "Never. We strictly use pH-neutral, biodegradable, and non-acidic cleaning agents that protect Italian marble, granite, wooden laminates, and chrome CP fittings.",
  },
  {
    question: "How many homes and offices have you cleaned so far?",
    answer:
      "We have completed over 10,000+ residential deep cleaning, move-in, sofa sanitization, and corporate housekeeping projects across Mumbai, Thane, Navi Mumbai, and Pune.",
  },
  {
    question: "What is your 100% Done Right Promise?",
    answer:
      "Every job ends with a supervisor room-by-room walkthrough. If any tile, window track, or cabinet is missed, our crew re-cleans it on the spot at zero extra cost.",
  },
];

const ABOUT_FAQS_COL2 = [
  {
    question: "Do you provide monthly corporate housekeeping and office AMC?",
    answer:
      "Yes. We deploy trained, uniformed janitors, pantry staff, and site supervisors on monthly and annual contracts (AMC) with guaranteed backup staff and GST invoicing.",
  },
  {
    question: "Which cities and localities do you cover?",
    answer:
      "We serve all of Mumbai (South Mumbai, Bandra, Andheri, Powai, Borivali, Dahisar), Thane, Navi Mumbai (Vashi, Kharghar, Panvel), Palghar, and Pune.",
  },
  {
    question: "Do you bring your own commercial machines and ladders?",
    answer:
      "Yes. Our teams arrive fully equipped with single-disc floor scrubbers, wet-and-dry HEPA vacuum cleaners, microfiber kits, and eco-safe chemicals.",
  },
  {
    question: "Are your services available on Sundays and public holidays?",
    answer:
      "Yes, 24 Housekeeping operates 24/7, Monday through Sunday, including weekends and festive seasons, with flexible morning and afternoon slots.",
  },
  {
    question: "Do you provide GST bills for housing societies and offices?",
    answer:
      "Yes. We provide proper GST-compliant tax invoices for all corporate housekeeping AMCs, office deep cleanings, and society water tank or common-area contracts.",
  },
  {
    question: "How can I contact your operations supervisor directly?",
    answer:
      "You can call us directly at +91-94533 94533, message us on WhatsApp, or submit a request on our Contact page for a guaranteed 15-minute callback.",
  },
];

const ALL_ABOUT_FAQS = [...ABOUT_FAQS_COL1, ...ABOUT_FAQS_COL2];

const AVATAR_BG = [
  "bg-brand-navy",
  "bg-brand-primary",
  "bg-brand-sky",
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About ${SITE.name}`,
  url: `${SITE.domain}/about`,
  description:
    "24 Housekeeping is a Mumbai-based residential deep cleaning and corporate housekeeping company operating from Dahisar East across Mumbai, Thane, Navi Mumbai, Palghar, and Pune.",
  mainEntity: {
    "@type": "LocalBusiness",
    name: SITE.name,
    url: SITE.domain,
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "₹₹",
    openingHours: "Mo-Su 00:00-23:59",
    areaServed: SITE.serviceAreas,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Us",
      item: `${SITE.domain}/about`,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_ABOUT_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([aboutSchema, breadcrumbSchema, faqSchema]),
        }}
      />

      {/* 1. Split Hero Banner (Crystal Clear Image, Zero Blue Gradient) */}
      <section
        aria-labelledby="about-hero-heading"
        className="border-b border-neutral-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 lg:pb-16 lg:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-xs font-medium text-neutral-600"
          >
            <Link href="/" className="hover:text-brand-primary transition-colors">
              Home
            </Link>
            <span className="mx-2 text-neutral-400">/</span>
            <span className="font-bold text-brand-navy">About Us</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-navy">
                <FiAward className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                <span>Mumbai&apos;s Trusted In-House Housekeeping Team</span>
              </div>

              <h1
                id="about-hero-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
              >
                About <span className="text-brand-primary">24 Housekeeping</span>{" "}
                — Clean Spaces. Healthy Life.
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                Headquartered in{" "}
                <strong className="font-semibold text-brand-navy">
                  Dahisar East, Mumbai
                </strong>
                , we operate a 100% in-house residential deep cleaning and
                corporate housekeeping workforce serving apartments, villas,
                gated societies, clinics, and offices across{" "}
                <strong className="font-semibold text-brand-navy">
                  Mumbai, Thane, Navi Mumbai, Palghar, and Pune
                </strong>
                .
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-brand-dark transition-colors"
                >
                  <span>Request a Free Quote</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-brand-navy bg-white px-5 py-3 text-sm font-bold text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
                >
                  <FiPhoneCall className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  <span>Call {SITE.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/banner.png"
                    alt="24 Housekeeping in-house uniformed cleaning team in Mumbai"
                    fill
                    priority
                    fetchPriority="high"
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 bg-brand-sky-light px-4 py-2.5 text-xs font-semibold text-brand-navy">
                  <span className="inline-flex items-center gap-1.5">
                    <FiUsers className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                    100% Direct Payroll Staff
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiShield className="h-3.5 w-3.5 text-brand-sky" aria-hidden="true" />
                    Police-Verified Crew
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                    24/7 Operations Desk
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Trust Stats Strip */}
        <div className="border-t border-neutral-200 bg-brand-sky-light">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4">
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <dd className="text-xl font-extrabold text-brand-navy sm:text-2xl">
                  {stat.value}
                </dd>
                <dt className="text-xs font-semibold text-neutral-600">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Our Story, Mission & Core Promise */}
      <section
        aria-labelledby="our-story-heading"
        className="mx-auto max-w-7xl px-4 py-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-sm leading-relaxed text-neutral-700 sm:text-base lg:col-span-7">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Our Story &amp; Philosophy
            </span>
            <h2
              id="our-story-heading"
              className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Why We Built an In-House Team Instead of an Aggregator App
            </h2>
            <p>
              Most homeowners and office managers in Mumbai have faced the same
              frustration with generic booking apps: a different unverified
              worker arrives every time, demands extra cash mid-job, uses harsh
              local acid that permanently dulls bathroom taps and marble, and
              rushes out before corners are actually clean.
            </p>
            <p>
              We founded{" "}
              <strong className="font-semibold text-brand-navy">
                24 Housekeeping
              </strong>{" "}
              to do the exact opposite. Every technician who enters your home or
              workplace is on our direct payroll—trained, uniformed, and
              supervised. Whether you book a one-time{" "}
              <Link
                href="/services/home-deep-cleaning"
                className="font-bold text-brand-primary underline-offset-2 hover:underline"
              >
                home deep cleaning
              </Link>{" "}
              or a monthly{" "}
              <Link
                href="/services/corporate-housekeeping"
                className="font-bold text-brand-primary underline-offset-2 hover:underline"
              >
                corporate housekeeping AMC
              </Link>
              , you receive the same accountable standard every single time.
            </p>
            <p>
              Mumbai&apos;s coastal humidity, metro construction dust, and heavy
              monsoon dampness create stubborn limescale, kitchen carbon grease,
              and upholstery allergens that routine mopping cannot touch. Our
              mission is to restore healthy, spotless spaces using commercial
              machinery and eco-safe chemistry—with zero hidden charges.
            </p>
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-brand-navy/15 border-l-4 border-l-brand-navy bg-brand-sky-light/50 p-6">
              <h3 className="text-lg font-extrabold text-brand-navy">
                Our Mission &amp; Service Guarantee
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                To deliver hotel-grade hygiene for everyday Mumbai homes and
                offices with 100% transparent pricing, verified staff, and
                non-toxic eco-friendly solutions.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <h3 className="text-base font-extrabold text-brand-navy">
                What Never Changes With 24 Housekeeping
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-neutral-700">
                <li className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                  <span>Fixed quote confirmed upfront before work starts</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                  <span>All commercial machines &amp; eco chemicals included</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                  <span>Guaranteed backup staff for corporate monthly AMCs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                  <span>100% free on-the-spot re-clean if anything is missed</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. In-House vs Aggregator Comparison Table */}
      <section
        aria-labelledby="comparison-heading"
        className="border-y border-neutral-200 bg-neutral-50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              The Difference
            </span>
            <h2
              id="comparison-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
            >
              24 Housekeeping vs. Typical Aggregator Apps
            </h2>
            <p className="mt-2 text-sm text-neutral-600 sm:text-base">
              See why 10,000+ families and facility managers switch to our
              in-house model.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-navy/15 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-bold">Criteria</th>
                  <th scope="col" className="px-5 py-4 font-bold text-brand-light">
                    24 Housekeeping (In-House)
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold text-sky-200">
                    Generic Aggregator Apps
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="odd:bg-white even:bg-neutral-50/70">
                    <td className="px-5 py-4 font-bold text-brand-navy">
                      {row.feature}
                    </td>
                    <td className="px-5 py-4 font-semibold text-neutral-900">
                      <span className="inline-flex items-center gap-2">
                        <FiCheckCircle className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                        <span>{row.us}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-neutral-600">
                      <span className="inline-flex items-center gap-2">
                        <FiXCircle className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
                        <span>{row.others}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Commercial Machines & Eco-Safe Chemicals */}
      <section
        aria-labelledby="equipment-heading"
        className="bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Commercial Equipment &amp; Chemistry
            </span>
            <h2
              id="equipment-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
            >
              Machines &amp; Surface-Safe Chemicals We Use
            </h2>
            <p className="mt-2 text-sm text-neutral-600 sm:text-base">
              Spotless results require 50% trained hands and 50% industrial
              machinery. We never use harsh industrial acid on your tiles or
              chrome fittings.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {EQUIPMENT_LIST.map((row) => (
              <article
                key={row.item}
                className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-primary bg-white p-6 shadow-xs"
              >
                <h3 className="text-base font-extrabold text-brand-navy sm:text-lg">
                  {row.item}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {row.use}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 4-Step Hiring, Verification & Supervision */}
      <section
        aria-labelledby="verification-heading"
        className="bg-brand-navy py-16 text-white"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Strict 4-Stage Vetting
            </span>
            <h2
              id="verification-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              How We Hire, Verify &amp; Supervise Our Crew
            </h2>
            <p className="mt-2.5 text-sm text-sky-100 sm:text-base">
              Inviting a cleaning team inside your home or office demands total
              peace of mind. Every technician passes four mandatory stages.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFICATION_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl border border-white/15 bg-white p-6 text-neutral-900 shadow-lg"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary text-sm font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-extrabold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Verified Customer Testimonials */}
      <section
        aria-labelledby="about-reviews-heading"
        className="bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <h2
            id="about-reviews-heading"
            className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
          >
            Trusted by Homeowners &amp; Businesses Across Mumbai
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review, idx) => (
              <article
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center gap-3 border-b border-neutral-100 pb-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white ${
                        AVATAR_BG[idx % AVATAR_BG.length]
                      }`}
                    >
                      {review.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-brand-navy">
                        {review.name}
                      </p>
                      <p className="text-xs text-neutral-500">{review.location}</p>
                    </div>
                  </div>
                  <div
                    className="mt-3 flex gap-1 text-brand-accent"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-4 text-xs font-bold text-brand-sky">
                  Service: {review.service}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Areas We Serve */}
      <section
        aria-labelledby="about-areas-heading"
        className="border-y border-neutral-200 bg-brand-sky-light/50 py-14"
      >
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2
            id="about-areas-heading"
            className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
          >
            Serving Mumbai, Thane, Navi Mumbai, Palghar &amp; Pune
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {SERVICE_AREAS.map((area) => (
              <li key={area.href}>
                <Link
                  href={area.href}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-navy/15 bg-white px-4 py-2 text-sm font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary transition-colors"
                >
                  <FiMapPin className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                  <span>Housekeeping in {area.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. 12 Detailed Company FAQs (2 Columns) */}
      <section
        aria-labelledby="about-faq-heading"
        className="bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>12 Company &amp; Service FAQs</span>
            </span>
            <h2
              id="about-faq-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Frequently Asked Questions About 24 Housekeeping
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-3">
              {ABOUT_FAQS_COL1.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-5 open:border-l-brand-primary"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-navy">
                    <span>{faq.question}</span>
                    <span className="text-xl font-bold leading-none text-brand-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="space-y-3">
              {ABOUT_FAQS_COL2.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-5 open:border-l-brand-primary"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-navy">
                    <span>{faq.question}</span>
                    <span className="text-xl font-bold leading-none text-brand-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Head Office NAP & Direct Booking CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-brand-navy/15 bg-brand-sky-light p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
              Direct Operations Desk
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-brand-navy">
              Visit Our Dahisar East Office or Call Directly
            </h2>
            <p className="text-sm leading-relaxed text-neutral-700">
              Need an instant estimate for your home, bungalow, or corporate
              office? Speak directly with our operations desk—no automated IVR
              loops.
            </p>

            <address className="not-italic space-y-2 pt-2 text-sm text-neutral-800">
              <p className="flex items-start gap-2.5">
                <FiMapPin className="mt-1 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <span>{SITE.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <FiPhoneCall className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="font-extrabold text-brand-navy hover:text-brand-primary"
                >
                  {SITE.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <FiMail className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-semibold hover:text-brand-primary"
                >
                  {SITE.email}
                </a>
              </p>
            </address>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-xs hover:bg-brand-dark transition-colors"
            >
              <span>Request a Free Quote</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-brand-navy bg-white px-6 py-3 text-sm font-bold text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
            >
              <FaWhatsapp className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}