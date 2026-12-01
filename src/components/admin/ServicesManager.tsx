"use client";

import { useState } from "react";
import { FiPlus, FiTrash2, FiUpload, FiRefreshCw } from "react-icons/fi";

export interface SerializedService {
  _id: string;
  slug: string;
  title: string;
  category: string;
  price: string;
  summary: string;
  image: string;
  highlights: string[];
  order: number;
  isActive: boolean;
}

export default function ServicesManager({
  initialServices,
}: {
  initialServices: SerializedService[];
}) {
  const [services, setServices] = useState<SerializedService[]>(initialServices);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("Residential");
  const [price, setPrice] = useState("Starts ₹2,499");
  const [image, setImage] = useState("/service1.png");
  const [summary, setSummary] = useState("");
  const [highlightsText, setHighlightsText] = useState("");
  const [order, setOrder] = useState(1);

  const [saving, setSaving] = useState(false);
  const [uploadingNew, setUploadingNew] = useState(false);
  const [replacingId, setReplacingId] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function uploadToImageKit(file: File): Promise<string | null> {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "/24housekeeping/services");

    const res = await fetch("/api/admin/upload-image", {
      method: "POST",
      body: fd,
    });
    const data = await res.json();

    if (!res.ok || !data.success || !data.url) {
      setMsg(data.message || "Image upload failed.");
      return null;
    }
    return data.url as string;
  }

  async function handleNewImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingNew(true);
    setMsg(null);
    try {
      const uploadedUrl = await uploadToImageKit(file);
      if (uploadedUrl) {
        setImage(uploadedUrl);
        setMsg("Image uploaded to ImageKit.");
      }
    } finally {
      setUploadingNew(false);
      e.target.value = "";
    }
  }

  async function handleReplaceImage(
    serviceId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;

    setReplacingId(serviceId);
    setMsg(null);
    try {
      const uploadedUrl = await uploadToImageKit(file);
      if (!uploadedUrl) return;

      const res = await fetch("/api/admin/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: serviceId, image: uploadedUrl }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setServices((prev) =>
          prev.map((s) => (s._id === serviceId ? data.service : s))
        );
        setMsg("Service image replaced successfully.");
      } else {
        setMsg(data.message || "Failed to update service image.");
      }
    } finally {
      setReplacingId(null);
      e.target.value = "";
    }
  }

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug: slug || title,
          category,
          price,
          image,
          summary,
          highlights: highlightsText,
          order,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setServices((prev) => [data.service, ...prev]);
        setTitle("");
        setSlug("");
        setSummary("");
        setHighlightsText("");
        setImage("/service1.png");
        setMsg("Service published.");
      } else {
        setMsg(data.message || "Error saving service.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(item: SerializedService) {
    const res = await fetch("/api/admin/services", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item._id, isActive: !item.isActive }),
    });
    const data = await res.json();
    if (data.success) {
      setServices((prev) =>
        prev.map((s) => (s._id === item._id ? data.service : s))
      );
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this service?")) return;
    const res = await fetch(`/api/admin/services?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (data.success) setServices((prev) => prev.filter((s) => s._id !== id));
  }

  return (
    <div className="space-y-8">
      {/* Add New Service Form */}
      <form
        onSubmit={handleAdd}
        className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-brand-navy">
            Add New Service
          </h2>
          {msg && (
            <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
              {msg}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Service Title (e.g. Full Home Deep Cleaning)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="Slug (e.g. home-deep-cleaning)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price (e.g. Starts ₹2,499)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Category (Residential / Commercial)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            placeholder="Order"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Image URL (auto-filled on upload)"
            className="rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
          />
        </div>

        {/* ImageKit Upload Box */}
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-dashed border-brand-navy/25 bg-brand-sky-light/40 p-4">
          <img
            src={image || "/service1.png"}
            alt="Service preview"
            className="h-16 w-24 rounded-lg border border-neutral-200 object-cover bg-white"
          />
          <div className="flex-1 min-w-[200px]">
            <p className="text-xs font-bold text-brand-navy">
              Service Cover Image (ImageKit)
            </p>
            <p className="mt-0.5 text-[11px] text-neutral-600">
              Upload PNG, JPG, or WebP. It will automatically save to ImageKit.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-4 py-2 text-xs font-bold text-white hover:bg-brand-navy-dark cursor-pointer">
            <FiUpload className="h-3.5 w-3.5" />
            <span>{uploadingNew ? "Uploading..." : "Upload Image"}</span>
            <input
              type="file"
              accept="image/*"
              disabled={uploadingNew}
              onChange={handleNewImageChange}
              className="hidden"
            />
          </label>
        </div>

        <textarea
          rows={2}
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Short summary..."
          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
        />

        <textarea
          rows={3}
          value={highlightsText}
          onChange={(e) => setHighlightsText(e.target.value)}
          placeholder="Highlights (one bullet per line)..."
          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm"
        />

        <button
          type="submit"
          disabled={saving || uploadingNew}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60 cursor-pointer"
        >
          <FiPlus className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Service"}</span>
        </button>
      </form>

      {/* Existing Services List with Replace Image */}
      <div className="space-y-3">
        {services.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
            No services in database yet. Add your first service above.
          </div>
        ) : (
          services.map((s) => (
            <div
              key={s._id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <img
                  src={s.image || "/service1.png"}
                  alt={s.title}
                  className="h-16 w-24 shrink-0 rounded-lg border border-neutral-200 object-cover bg-neutral-100"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-extrabold text-brand-navy">
                      {s.title}
                    </h3>
                    <span className="rounded-md bg-brand-light px-2 py-0.5 text-xs font-bold text-brand-primary">
                      {s.price}
                    </span>
                    <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600">
                      /{s.slug}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-neutral-600">{s.summary}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <label className="inline-flex items-center gap-1.5 rounded-lg border border-brand-navy/20 bg-brand-sky-light px-3 py-1.5 text-xs font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary cursor-pointer">
                  <FiRefreshCw
                    className={`h-3.5 w-3.5 ${
                      replacingId === s._id ? "animate-spin" : ""
                    }`}
                  />
                  <span>
                    {replacingId === s._id ? "Uploading..." : "Replace Image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={replacingId === s._id}
                    onChange={(e) => handleReplaceImage(s._id, e)}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => toggleActive(s)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    s.isActive
                      ? "bg-brand-light text-brand-primary"
                      : "bg-neutral-200 text-neutral-600"
                  }`}
                >
                  {s.isActive ? "Active" : "Hidden"}
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(s._id)}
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