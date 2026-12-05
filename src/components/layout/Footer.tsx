import Image from "next/image";
import Link from "next/link";
import {
  FiPhoneCall,
  FiMail,
  FiMapPin,
  FiArrowUpRight,
  FiClock,
  FiCalendar,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";

const SERVICES = [
  { label: "Home Deep Cleaning", href: "/services/home-deep-cleaning" },
  { label: "Corporate Housekeeping", href: "/services/corporate-housekeeping" },
  { label: "Sofa & Carpet Cleaning", href: "/services/sofa-carpet-cleaning" },
  { label: "Kitchen & Bathroom Cleaning", href: "/services/kitchen-bathroom-cleaning" },
  { label: "Move-In / Move-Out Cleaning", href: "/services/move-in-out-cleaning" },
];

const AREAS = [
  { label: "Mumbai", href: "/locations/mumbai" },
  { label: "Dahisar", href: "/locations/dahisar" },
  { label: "Andheri", href: "/locations/andheri" },
  { label: "Thane", href: "/locations/thane" },
  { label: "Navi Mumbai", href: "/locations/navi-mumbai" },
  { label: "Pune", href: "/locations/pune" },
];

const COMPANY = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "All Services", href: "/services" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-brand-primary bg-white text-neutral-700 pb-16 lg:pb-0">
      <div className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-extrabold text-brand-navy sm:text-xl">
              Need home deep cleaning or office housekeeping today?
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              Talk directly to our Mumbai operations desk for same-day slots and
              transparent upfront pricing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:+${SITE.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-brand-dark transition-colors"
            >
              <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{SITE.phone}</span>
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary transition-colors"
            >
              <FaWhatsapp className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-navy-dark transition-colors"
            >
              <FiCalendar className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              <span>Book Online</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <Link
              href="/"
              aria-label="24 Housekeeping — Clean Spaces. Healthy Life."
              className="inline-block"
            >
              <Image
                src="/logo.png"
                alt="24 Housekeeping — Clean Spaces. Healthy Life."
                width={300}
                height={90}
                className="h-16 w-auto object-contain sm:h-20"
              />
            </Link>

            <p className="text-sm leading-relaxed text-neutral-600">
              Trusted residential deep cleaning and 24/7 corporate housekeeping
              across Mumbai, Thane, Navi Mumbai, and Pune. Police-verified
              in-house crew, commercial scrubbers, and 100% eco-friendly
              solutions.
            </p>

            <nav aria-label="Social media" className="flex gap-4 text-sm">
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-navy hover:text-brand-primary transition-colors"
              >
                Facebook
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-navy hover:text-brand-primary transition-colors"
              >
                Instagram
              </a>
            </nav>

            <address className="not-italic space-y-2.5 pt-1 text-sm text-neutral-700">
              <p className="flex items-start gap-2.5">
                <FiMapPin
                  className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <span>{SITE.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <FiPhoneCall
                  className="h-4 w-4 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="font-bold text-brand-navy hover:text-brand-primary transition-colors"
                >
                  {SITE.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <FiMail
                  className="h-4 w-4 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-brand-primary transition-colors"
                >
                  {SITE.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <FiClock
                  className="h-4 w-4 shrink-0 text-brand-sky"
                  aria-hidden="true"
                />
                <span>Open 24/7 • Monday to Sunday</span>
              </p>
            </address>
          </div>

          <nav aria-label="Footer Services" className="md:col-span-3">
            <h2 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-brand-navy">
              Cleaning Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-700 hover:text-brand-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:underline"
            >
              <span>View all 12 services</span>
              <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </nav>

          <nav aria-label="Footer Service Areas" className="md:col-span-3">
            <h2 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-brand-navy">
              Areas We Serve
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {AREAS.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className="text-neutral-700 hover:text-brand-primary transition-colors"
                  >
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/locations"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:underline"
            >
              <span>View all locations</span>
              <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </nav>

          <nav aria-label="Footer Company" className="md:col-span-2">
            <h2 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-brand-navy">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm">
              {COMPANY.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-neutral-700 hover:text-brand-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-neutral-600 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-brand-navy transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-brand-navy transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/sitemap.xml"
              className="hover:text-brand-navy transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}