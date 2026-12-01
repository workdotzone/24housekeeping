"use client";

import { useState } from "react";
import { FiPlus, FiTrash2, FiMapPin } from "react-icons/fi";

export interface SerializedLocation {
  _id: string;
  slug: string;
  name: string;
  region: string;
  responseTime: string;
  heroSummary: string;
  localInsight: string;
  nearbyLocalities: string[];
  order: number;
  isActive: boolean;
}

export default function LocationsManager({
  initialLocations,
}: {
  initialLocations: SerializedLocation[];
}) {
  const [locations, setLocations] =
    useState<SerializedLocation[]>(initialLocations);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [region, setRegion] = useState("Mumbai MMR");
  const [responseTime, setResponseTime] = useState("Same-Day Dispatch");
  const [heroSummary, setHeroSummary] = useState("");
  const [localInsight, setLocalInsight] = useState("");
  const [nearbyText, setNearbyText] = useState("");
  const [order, setOrder] = useState(1);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);

    try {
      const res = await fetch("/api/admin/locations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug: slug || name,
          region,
          responseTime,
          heroSummary,
          localInsight,
          nearbyLocalities: nearbyText,
          order,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLocations((prev) => [data.location, ...prev]);
        setName("");
        setSlug("");
        setHeroSummary("");
        setLocalInsight("");
        setNearbyText("");
        setMsg("Location published.");
      } else {
        setMsg(data.message || "Error saving location.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(item: SerializedLocation) {
    const res = await fetch("/api/admin/locations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item._id, isActive: !item.isActive }),
    });
    const data = await res.json();
    if (data.success) {
      setLocations((prev) =>
        prev.map((l) => (l._id === item._id ? data.location : l))
      );
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this location?")) return;
    const res = await fetch(
      `/api/admin/locations?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (data.success) {
      setLocations((prev) => prev.filter((l) => l._id !== id));
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-brand-navy">
            Add New Location / City Slug
          </h2>
          {msg && (
            <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
              {msg}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="City Name (e.g. Thane)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="Slug (e.g. thane)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            placeholder="Region (e.g. Mumbai MMR)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={responseTime}
            onChange={(e) => setResponseTime(e.target.value)}
            placeholder="Response (e.g. 2-4 Hrs Dispatch)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            placeholder="Order"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
        </div>

        <textarea
          rows={2}
          required
          value={heroSummary}
          onChange={(e) => setHeroSummary(e.target.value)}
          placeholder="Hero summary for this location..."
          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
        />

        <textarea
          rows={3}
          required
          value={localInsight}
          onChange={(e) => setLocalInsight(e.target.value)}
          placeholder="Local service advantage / insight paragraph..."
          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
        />

        <input
          type="text"
          value={nearbyText}
          onChange={(e) => setNearbyText(e.target.value)}
          placeholder="Nearby localities (comma-separated: Hiranandani, Ghodbunder, Majiwada)"
          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
        />

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark cursor-pointer"
        >
          <FiPlus className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Location"}</span>
        </button>
      </form>

      <div className="space-y-3">
        {locations.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
            No locations in database yet. Add your first location above.
          </div>
        ) : (
          locations.map((loc) => (
            <div
              key={loc._id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <FiMapPin className="h-4 w-4 text-brand-primary" />
                  <h3 className="text-base font-extrabold text-brand-navy">
                    {loc.name}
                  </h3>
                  <span className="rounded-md bg-brand-light px-2 py-0.5 text-xs font-bold text-brand-primary">
                    /locations/{loc.slug}
                  </span>
                  <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600">
                    {loc.region}
                  </span>
                </div>
                <p className="mt-1 text-xs text-neutral-600">
                  {loc.heroSummary}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleActive(loc)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    loc.isActive
                      ? "bg-brand-light text-brand-primary"
                      : "bg-neutral-200 text-neutral-600"
                  }`}
                >
                  {loc.isActive ? "Active" : "Hidden"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(loc._id)}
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