"use client";

import { useState } from "react";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiCheck,
  FiX,
} from "react-icons/fi";
import type { FaqScope } from "@/models/FaqItem";

export interface SerializedFaq {
  _id: string;
  question: string;
  answer: string;
  scope: FaqScope;
  targetSlug: string;
  category: string;
  order: number;
  isActive: boolean;
}

interface FaqsManagerProps {
  initialFaqs: SerializedFaq[];
  serviceSlugs: { slug: string; label: string }[];
  locationSlugs: { slug: string; label: string }[];
}

const SCOPE_LABELS: Record<FaqScope, string> = {
  global: "Main /faq Page",
  home: "Home Page",
  service: "Service (All or Specific Slug)",
  location: "Location (All or Specific City Slug)",
};

export default function FaqsManager({
  initialFaqs,
  serviceSlugs,
  locationSlugs,
}: FaqsManagerProps) {
  const [faqs, setFaqs] = useState<SerializedFaq[]>(initialFaqs);
  const [filterScope, setFilterScope] = useState<string>("all");
  const [searchText, setSearchText] = useState("");

  // Add Form State
  const [scope, setScope] = useState<FaqScope>("global");
  const [targetSlug, setTargetSlug] = useState<string>("all");
  const [category, setCategory] = useState<string>("General");
  const [order, setOrder] = useState<number>(0);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Inline Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQuestion, setEditQuestion] = useState("");
  const [editAnswer, setEditAnswer] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editTargetSlug, setEditTargetSlug] = useState("all");

  function handleScopeChange(nextScope: FaqScope) {
    setScope(nextScope);
    setTargetSlug("all");
  }

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          answer,
          scope,
          targetSlug,
          category,
          order,
          isActive: true,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.faq) {
        setFaqs((prev) => [data.faq, ...prev]);
        setQuestion("");
        setAnswer("");
        setFeedback("FAQ added and published.");
      } else {
        setFeedback(data.message || "Could not add FAQ.");
      }
    } finally {
      setSaving(false);
    }
  }

  function startEdit(item: SerializedFaq) {
    setEditingId(item._id);
    setEditQuestion(item.question);
    setEditAnswer(item.answer);
    setEditCategory(item.category);
    setEditTargetSlug(item.targetSlug);
  }

  async function saveEdit(id: string) {
    const res = await fetch("/api/admin/faqs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        question: editQuestion,
        answer: editAnswer,
        category: editCategory,
        targetSlug: editTargetSlug,
      }),
    });
    const data = await res.json();
    if (res.ok && data.success && data.faq) {
      setFaqs((prev) => prev.map((f) => (f._id === id ? data.faq : f)));
      setEditingId(null);
    }
  }

  async function toggleActive(item: SerializedFaq) {
    const res = await fetch("/api/admin/faqs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item._id, isActive: !item.isActive }),
    });
    const data = await res.json();
    if (res.ok && data.success && data.faq) {
      setFaqs((prev) => prev.map((f) => (f._id === item._id ? data.faq : f)));
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this FAQ permanently?")) return;
    const res = await fetch(`/api/admin/faqs?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setFaqs((prev) => prev.filter((f) => f._id !== id));
    }
  }

  const visibleFaqs = faqs.filter((item) => {
    const matchScope = filterScope === "all" || item.scope === filterScope;
    const q = searchText.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.targetSlug.toLowerCase().includes(q);
    return matchScope && matchSearch;
  });

  return (
    <div className="space-y-8">
      {/* Add New FAQ Card */}
      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-brand-navy">
            Add New FAQ (Home, Service, Location or Main FAQ)
          </h2>
          {feedback && (
            <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
              {feedback}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="block text-xs font-bold text-brand-navy">
              Where Should It Appear?
            </label>
            <select
              value={scope}
              onChange={(e) => handleScopeChange(e.target.value as FaqScope)}
              className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-semibold text-brand-navy"
            >
              <option value="global">Main /faq Page</option>
              <option value="home">Home Page</option>
              <option value="service">Service Page / Slug</option>
              <option value="location">Location Page / City Slug</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-navy">
              Target Slug
            </label>
            {scope === "service" ? (
              <select
                value={targetSlug}
                onChange={(e) => setTargetSlug(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
              >
                <option value="all">All Services (/services)</option>
                {serviceSlugs.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    /services/{s.slug} ({s.label})
                  </option>
                ))}
              </select>
            ) : scope === "location" ? (
              <select
                value={targetSlug}
                onChange={(e) => setTargetSlug(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm"
              >
                <option value="all">All Locations (/locations)</option>
                {locationSlugs.map((l) => (
                  <option key={l.slug} value={l.slug}>
                    /locations/{l.slug} ({l.label})
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                readOnly
                value="all (page-wide)"
                className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-600"
              />
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-navy">
              Category Tag
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Pricing, Booking, AMC"
              className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-navy">
              Display Order
            </label>
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-navy">
            Question *
          </label>
          <input
            type="text"
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. How much does 2 BHK deep cleaning cost in Thane?"
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-navy">
            Answer *
          </label>
          <textarea
            rows={3}
            required
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write a clear, helpful, SEO-friendly answer..."
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60 cursor-pointer"
        >
          <FiPlus className="h-4 w-4" />
          <span>{saving ? "Saving FAQ..." : "Save FAQ"}</span>
        </button>
      </form>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "all", label: `All (${faqs.length})` },
            { id: "global", label: "Main FAQ" },
            { id: "home", label: "Home" },
            { id: "service", label: "Services" },
            { id: "location", label: "Locations" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterScope(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                filterScope === tab.id
                  ? "bg-brand-navy text-white"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search question, answer, or slug..."
          className="w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm sm:w-72"
        />
      </div>

      {/* FAQs List */}
      <div className="space-y-3">
        {visibleFaqs.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
            No FAQs in this filter yet. Add one above or keep existing static FAQs active.
          </div>
        ) : (
          visibleFaqs.map((item) => {
            const isEditing = editingId === item._id;

            return (
              <article
                key={item._id}
                className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="rounded-md bg-brand-navy px-2.5 py-0.5 text-white">
                      {SCOPE_LABELS[item.scope]}
                    </span>
                    <span className="rounded-md bg-brand-sky-light px-2.5 py-0.5 text-brand-navy">
                      slug: {item.targetSlug}
                    </span>
                    <span className="rounded-md bg-neutral-100 px-2.5 py-0.5 text-neutral-700">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleActive(item)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                        item.isActive
                          ? "bg-brand-light text-brand-primary"
                          : "bg-neutral-200 text-neutral-600"
                      }`}
                    >
                      {item.isActive ? "Active" : "Hidden"}
                    </button>

                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        aria-label="Edit FAQ"
                        className="rounded-lg border border-neutral-200 p-1.5 text-brand-navy hover:bg-neutral-50 cursor-pointer"
                      >
                        <FiEdit2 className="h-4 w-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      aria-label="Delete FAQ"
                      className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100 cursor-pointer"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {isEditing ? (
                  <div className="mt-4 space-y-3">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        value={editTargetSlug}
                        onChange={(e) => setEditTargetSlug(e.target.value)}
                        placeholder="Target slug (e.g. all, thane)"
                        className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        placeholder="Category"
                        className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                      />
                    </div>
                    <input
                      type="text"
                      value={editQuestion}
                      onChange={(e) => setEditQuestion(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm font-bold"
                    />
                    <textarea
                      rows={3}
                      value={editAnswer}
                      onChange={(e) => setEditAnswer(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => saveEdit(item._id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-brand-primary px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
                      >
                        <FiCheck className="h-3.5 w-3.5" />
                        <span>Save Changes</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="inline-flex items-center gap-1 rounded-lg border border-neutral-300 px-3.5 py-1.5 text-xs font-bold text-neutral-700 cursor-pointer"
                      >
                        <FiX className="h-3.5 w-3.5" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3">
                    <h3 className="text-sm font-extrabold text-brand-navy sm:text-base">
                      {item.question}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {item.answer}
                    </p>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}