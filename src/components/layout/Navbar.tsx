"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiMenu,
  FiX,
  FiPhoneCall,
  FiChevronDown,
  FiCalendar,
  FiClock,
  FiShield,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";

const SERVICE_LINKS = [
  { label: "Home Deep Cleaning", href: "/services/home-deep-cleaning" },
  { label: "Corporate Housekeeping", href: "/services/corporate-housekeeping" },
  { label: "Sofa & Carpet Cleaning", href: "/services/sofa-carpet-cleaning" },
  { label: "Kitchen & Bathroom Cleaning", href: "/services/kitchen-bathroom-cleaning" },
  { label: "Move-In / Move-Out Cleaning", href: "/services/move-in-out-cleaning" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Locations", href: "/locations" },
  { label: "About Us", href: "/about" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isServicesActive = pathname?.startsWith("/services");

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="bg-brand-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-sky-100">
              <FiClock className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
              <span>24/7 Service across Mumbai, Thane, Navi Mumbai &amp; Pune</span>
            </span>
            <span className="hidden items-center gap-1.5 font-medium text-sky-100 md:inline-flex">
              <FiShield className="h-3.5 w-3.5 text-brand-sky" aria-hidden="true" />
              <span>100% Verified In-House Crew</span>
            </span>
          </div>

          <div className="hidden items-center gap-4 sm:flex">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-primary transition-colors"
            >
              <FaWhatsapp className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-b-2 border-brand-primary/20 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
          <Link
            href="/"
            aria-label="24 Housekeeping — Clean Spaces. Healthy Life. Home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/logo.png"
              alt="24 Housekeeping — Clean Spaces. Healthy Life."
              width={280}
              height={84}
              priority
              fetchPriority="high"
              className="h-14 w-auto object-contain sm:h-16 lg:h-[72px]"
            />
          </Link>

          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={`py-2 text-sm font-bold transition-colors ${
                pathname === "/"
                  ? "border-b-2 border-brand-primary text-brand-primary"
                  : "text-brand-navy hover:text-brand-primary"
              }`}
            >
              Home
            </Link>

            <div className="group relative">
              <Link
                href="/services"
                aria-current={isServicesActive ? "page" : undefined}
                className={`inline-flex items-center gap-1 py-2 text-sm font-bold transition-colors ${
                  isServicesActive
                    ? "border-b-2 border-brand-primary text-brand-primary"
                    : "text-brand-navy hover:text-brand-primary"
                }`}
              >
                <span>Services</span>
                <FiChevronDown
                  className="h-4 w-4 transition-transform group-hover:rotate-180"
                  aria-hidden="true"
                />
              </Link>

              <div className="invisible absolute left-0 top-full w-64 translate-y-1 rounded-xl border border-brand-navy/15 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3.5 py-2.5 text-sm font-semibold text-brand-navy hover:bg-brand-sky-light hover:text-brand-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-1 border-t border-neutral-100 pt-1">
                  <Link
                    href="/services"
                    className="block rounded-lg px-3.5 py-2 text-xs font-bold text-brand-primary hover:bg-brand-light transition-colors"
                  >
                    View All Cleaning Services →
                  </Link>
                </div>
              </div>
            </div>

            {NAV_LINKS.slice(1).map((item) => {
              const active =
                pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`py-2 text-sm font-bold transition-colors ${
                    active
                      ? "border-b-2 border-brand-primary text-brand-primary"
                      : "text-brand-navy hover:text-brand-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:+${SITE.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-lg border border-brand-navy/20 bg-brand-sky-light px-3.5 py-2.5 text-sm font-extrabold text-brand-navy hover:border-brand-sky hover:text-brand-sky transition-colors"
            >
              <FiPhoneCall className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              <span>{SITE.phone}</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-dark transition-colors"
            >
              <FiCalendar className="h-4 w-4" aria-hidden="true" />
              <span>Get Free Quote</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:+${SITE.phoneRaw}`}
              aria-label={`Call ${SITE.phone}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-sky-light text-brand-navy"
            >
              <FiPhoneCall className="h-4 w-4 text-brand-primary" aria-hidden="true" />
            </a>

            <button
              type="button"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-navy/20 text-brand-navy"
            >
              {mobileOpen ? (
                <FiX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <FiMenu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-b border-neutral-200 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-sky-light"
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-sky-light"
              >
                <span>Services</span>
                <FiChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileServicesOpen && (
                <div className="ml-3 mt-1 space-y-1 border-l-2 border-brand-primary pl-4">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md py-2 text-sm font-medium text-neutral-700 hover:text-brand-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-xs font-bold text-brand-primary"
                  >
                    View All Services →
                  </Link>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-sky-light"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 flex flex-col gap-2.5 border-t border-neutral-100 pt-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-brand-primary py-3 text-sm font-bold text-white"
              >
                <FiCalendar className="h-4 w-4" aria-hidden="true" />
                <span>Get Free Quote</span>
              </Link>
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-brand-navy py-2.5 text-sm font-bold text-white"
              >
                <FiPhoneCall className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}