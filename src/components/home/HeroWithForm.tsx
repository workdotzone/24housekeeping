"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FiPhoneCall,
  FiStar,
  FiCheckCircle,
  FiShield,
  FiMapPin,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import { HOME_STATS } from "@/data/homeData";

export default function HeroWithForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      city: String(formData.get("city") || ""),
      source: "Hero Quote Form",
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(data.message || "Could not submit inquiry. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please call us directly.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section aria-labelledby="hero-heading" className="w-full bg-white">
      <div className="relative w-full overflow-hidden bg-neutral-900">
        {/* Mobile: 100% full uncropped image + branded overlay so it never looks empty */}
        <div className="relative w-full lg:hidden">
          <Image
            src="/banner.png"
            alt="24 Housekeeping professional home deep cleaning and corporate housekeeping team in Mumbai, Thane, Navi Mumbai and Pune"
            width={1920}
            height={1080}
            priority
            fetchPriority="high"
            quality={85}
            sizes="100vw"
            className="block h-auto w-full"
          />
          <div
            className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4"
            aria-hidden="true"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                <FiStar className="h-3 w-3 fill-brand-accent text-brand-accent" />
                4.9/5 Rated • 10,000+ Homes Cleaned
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary px-3 py-1 text-[11px] font-bold text-white">
                <FiMapPin className="h-3 w-3" />
                Mumbai • Thane • Pune
              </span>
            </div>
          </div>
        </div>

        {/* Desktop: Full-bleed crisp banner with subtle neutral scrim (zero blue gradient) */}
        <div className="hidden lg:block">
          <Image
            src="/banner.png"
            alt="24 Housekeeping professional home deep cleaning and corporate housekeeping team in Mumbai, Thane, Navi Mumbai and Pune"
            fill
            priority
            fetchPriority="high"
            quality={85}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/20"
            aria-hidden="true"
          />
        </div>

        {/* Main Content + Quote Form */}
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 lg:grid-cols-12 lg:gap-10 lg:py-14">
          <div className="lg:col-span-7">
            <div className="hidden items-center gap-2 rounded-full border border-white/25 bg-black/55 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-xs lg:inline-flex">
              <FiStar
                className="h-3.5 w-3.5 fill-brand-accent text-brand-accent"
                aria-hidden="true"
              />
              <span>4.9/5 Rated Home Deep Cleaning &amp; Housekeeping in Mumbai</span>
            </div>

            <h1
              id="hero-heading"
              className="text-2xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:mt-4 lg:text-5xl lg:leading-[1.12]"
            >
              Home Deep Cleaning &amp; 24/7 Housekeeping Services in Mumbai
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-100 drop-shadow-xs sm:text-base lg:mt-4 lg:text-lg">
              Mechanized home deep cleaning, sofa &amp; carpet shampooing, and
              corporate housekeeping across{" "}
              <strong className="font-bold text-white">
                Mumbai, Thane, Navi Mumbai, and Pune
              </strong>
              . Police-verified in-house crew, commercial scrubbers, and 100%
              eco-friendly, child-safe solutions.
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 text-sm font-medium text-white sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <FiCheckCircle
                  className="h-4 w-4 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <span>Same-day &amp; weekend cleaning slots</span>
              </li>
              <li className="flex items-center gap-2">
                <FiCheckCircle
                  className="h-4 w-4 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <span>Upfront pricing with zero hidden fees</span>
              </li>
              <li className="flex items-center gap-2">
                <FiCheckCircle
                  className="h-4 w-4 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <span>Commercial machines &amp; eco chemicals</span>
              </li>
              <li className="flex items-center gap-2">
                <FiCheckCircle
                  className="h-4 w-4 shrink-0 text-brand-primary"
                  aria-hidden="true"
                />
                <span>100% on-spot re-clean guarantee</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-dark transition-colors"
              >
                <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>

              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-black/50 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-xs hover:bg-white hover:text-brand-navy transition-colors"
              >
                <FaWhatsapp
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/30 bg-white/95 shadow-2xl backdrop-blur-md">
              <div className="bg-brand-navy px-6 py-4 text-white">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold tracking-tight">
                    Get a Free Cleaning Quote
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-0.5 text-[11px] font-bold text-white">
                    <FiShield className="h-3 w-3" aria-hidden="true" />
                    15-Min Callback
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-sky-100">
                  Clean Spaces. Healthy Life. Instant estimate for homes &amp; offices.
                </p>
              </div>

              <div className="p-5 sm:p-6">
                {submitted ? (
                  <div
                    role="status"
                    className="space-y-3 rounded-xl border border-brand-primary/30 bg-brand-light p-5 text-center"
                  >
                    <FiCheckCircle
                      className="mx-auto h-9 w-9 text-brand-primary"
                      aria-hidden="true"
                    />
                    <p className="text-base font-bold text-brand-navy">
                      Thank You! Quote Request Received
                    </p>
                    <p className="text-xs text-neutral-700">
                      Our Mumbai supervisor will call you within 15 minutes with
                      your transparent estimate.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-bold text-brand-primary hover:underline cursor-pointer"
                    >
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    aria-label="Request a Free Housekeeping Quote"
                    className="space-y-3"
                  >
                    {errorMsg && (
                      <p
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <div>
                      <label
                        htmlFor="hero-name"
                        className="block text-xs font-bold text-brand-navy"
                      >
                        Full Name *
                      </label>
                      <input
                        id="hero-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Enter your full name"
                        className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-phone"
                        className="block text-xs font-bold text-brand-navy"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="hero-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="hero-service"
                          className="block text-xs font-bold text-brand-navy"
                        >
                          Service Needed *
                        </label>
                        <select
                          id="hero-service"
                          name="service"
                          className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20"
                        >
                          <option value="Home Deep Cleaning">Home Deep Cleaning</option>
                          <option value="Corporate Housekeeping">Corporate Housekeeping</option>
                          <option value="Sofa & Carpet Cleaning">Sofa &amp; Carpet Cleaning</option>
                          <option value="Kitchen & Bathroom Cleaning">Kitchen &amp; Bathroom</option>
                          <option value="Move-In / Move-Out Cleaning">Move-In / Move-Out</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="hero-city"
                          className="block text-xs font-bold text-brand-navy"
                        >
                          Area / City *
                        </label>
                        <input
                          id="hero-city"
                          name="city"
                          type="text"
                          autoComplete="address-level2"
                          required
                          placeholder="e.g. Andheri, Thane"
                          className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-lg bg-brand-primary py-3 text-sm font-bold text-white shadow-sm hover:bg-brand-dark disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {loading ? "Submitting..." : "Request Free Estimate"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Trust Stats Strip Below Hero (keeps banner height compact) */}
      <div className="border-b border-neutral-200 bg-brand-sky-light">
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
  );
}