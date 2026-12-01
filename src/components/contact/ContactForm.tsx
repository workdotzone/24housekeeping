"use client";

import { useState } from "react";
import { FiCheckCircle } from "react-icons/fi";

export default function ContactForm() {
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
      preferredDate: String(formData.get("preferredDate") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(data.message || "Could not submit inquiry.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please call us directly.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-brand-light p-6 text-center sm:p-8">
        <FiCheckCircle className="mx-auto h-10 w-10 text-brand-primary" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-bold text-neutral-900">
          Inquiry Received
        </h3>
        <p className="mt-1.5 text-sm text-neutral-700">
          Thank you for reaching out. Our Mumbai operations desk will call you
          within 15 minutes with your estimate.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 hover:border-brand-primary hover:text-brand-primary transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMsg && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {errorMsg}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-neutral-700">
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-neutral-700">
            Phone Number *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-service" className="block text-xs font-semibold text-neutral-700">
            Service Required *
          </label>
          <select
            id="contact-service"
            name="service"
            className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none"
          >
            <option value="Home Deep Cleaning">Home Deep Cleaning (1/2/3/4 BHK)</option>
            <option value="Corporate Housekeeping">Corporate Housekeeping (AMC)</option>
            <option value="Sofa & Carpet Cleaning">Sofa &amp; Carpet Cleaning</option>
            <option value="Kitchen & Bathroom Cleaning">Kitchen &amp; Bathroom Cleaning</option>
            <option value="Move-In / Move-Out Cleaning">Move-In / Move-Out Cleaning</option>
            <option value="Water Tank & Floor Polishing">Water Tank &amp; Floor Polishing</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-city" className="block text-xs font-semibold text-neutral-700">
            Locality / City *
          </label>
          <input
            id="contact-city"
            name="city"
            type="text"
            required
            placeholder="e.g. Dahisar, Andheri, Thane"
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-date" className="block text-xs font-semibold text-neutral-700">
          Preferred Date (Optional)
        </label>
        <input
          id="contact-date"
          name="preferredDate"
          type="date"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-neutral-700">
          Property Size or Notes (Optional)
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          placeholder="e.g. 2 BHK furnished flat, need kitchen + 2 bathrooms deep cleaned..."
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-primary py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60 transition-colors"
      >
        {loading ? "Submitting..." : "Request Free Quote"}
      </button>
    </form>
  );
}