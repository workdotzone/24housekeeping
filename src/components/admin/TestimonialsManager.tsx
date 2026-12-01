"use client";

import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";

export interface SerializedTestimonial {
  _id: string;
  name: string;
  location: string;
  service: string;
  quote: string;
  rating: number;
  order: number;
  isActive: boolean;
}

export default function TestimonialsManager({
  initialTestimonials,
}: {
  initialTestimonials: SerializedTestimonial[];
}) {
  const [items, setItems] = useState<SerializedTestimonial[]>(initialTestimonials);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(5);
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, location, service, quote, rating }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setItems((prev) => [data.testimonial, ...prev]);
        setName("");
        setLocation("");
        setService("");
        setQuote("");
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(item: SerializedTestimonial) {
    const res = await fetch("/api/admin/testimonials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item._id, isActive: !item.isActive }),
    });
    const data = await res.json();
    if (data.success) {
      setItems((prev) => prev.map((t) => (t._id === item._id ? data.testimonial : t)));
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/admin/testimonials?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (data.success) setItems((prev) => prev.filter((t) => t._id !== id));
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
      >
        <h2 className="text-lg font-extrabold text-brand-navy">Add Customer Review</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Customer Name"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location (e.g. Andheri West)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            placeholder="Service (e.g. 2 BHK Deep Cleaning)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          >
            <option value={5}>5 Stars</option>
            <option value={4}>4 Stars</option>
            <option value={3}>3 Stars</option>
          </select>
        </div>
        <textarea
          rows={3}
          required
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="Customer review quote..."
          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark cursor-pointer"
        >
          <FiPlus className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Review"}</span>
        </button>
      </form>

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
            No reviews in database yet.
          </div>
        ) : (
          items.map((t) => (
            <div
              key={t._id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-extrabold text-brand-navy">
                  {t.name} • <span className="font-medium text-neutral-500">{t.location}</span>
                </p>
                <p className="mt-1 text-xs text-neutral-700">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-1 text-[11px] font-bold text-brand-sky">{t.service}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleActive(t)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    t.isActive ? "bg-brand-light text-brand-primary" : "bg-neutral-200 text-neutral-600"
                  }`}
                >
                  {t.isActive ? "Active" : "Hidden"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(t._id)}
                  className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 cursor-pointer"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}