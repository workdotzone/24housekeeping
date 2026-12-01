"use client";

import { useState } from "react";
import {
  FiSearch,
  FiPhoneCall,
  FiTrash2,
  FiRefreshCw,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export interface SerializedLead {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  city: string;
  propertySize?: string;
  preferredDate?: string;
  notes?: string;
  source?: string;
  status: "new" | "contacted" | "quoted" | "booked" | "completed" | "cancelled";
  adminNotes?: string;
  createdAt: string;
}

const STATUS_OPTIONS: SerializedLead["status"][] = [
  "new",
  "contacted",
  "quoted",
  "booked",
  "completed",
  "cancelled",
];

const STATUS_BADGE: Record<SerializedLead["status"], string> = {
  new: "bg-amber-100 text-amber-800 border-amber-200",
  contacted: "bg-sky-100 text-sky-800 border-sky-200",
  quoted: "bg-indigo-100 text-indigo-800 border-indigo-200",
  booked: "bg-emerald-100 text-emerald-800 border-emerald-200",
  completed: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

export default function LeadsManager({
  initialLeads,
}: {
  initialLeads: SerializedLead[];
}) {
  const [leads, setLeads] = useState<SerializedLead[]>(initialLeads);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  async function refreshLeads() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/leads");
      const data = await res.json();
      if (data.success) setLeads(data.leads);
    } finally {
      setRefreshing(false);
    }
  }

  async function updateLead(
    id: string,
    payload: { status?: SerializedLead["status"]; adminNotes?: string }
  ) {
    setBusyId(id);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...payload }),
      });
      const data = await res.json();
      if (data.success && data.lead) {
        setLeads((prev) =>
          prev.map((item) => (item._id === id ? data.lead : item))
        );
      }
    } finally {
      setBusyId(null);
    }
  }

  async function deleteLead(id: string) {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/leads?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setLeads((prev) => prev.filter((item) => item._id !== id));
      }
    } finally {
      setBusyId(null);
    }
  }

  const filteredLeads = leads.filter((lead) => {
    const matchesStatus =
      statusFilter === "all" || lead.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lead.name.toLowerCase().includes(q) ||
      lead.phone.toLowerCase().includes(q) ||
      lead.city.toLowerCase().includes(q) ||
      lead.service.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <FiSearch
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, area, or service..."
            className="w-full rounded-lg border border-neutral-300 py-2 pl-10 pr-3.5 text-sm focus:border-brand-sky focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by lead status"
            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-semibold text-brand-navy focus:border-brand-sky focus:outline-none"
          >
            <option value="all">All Statuses ({leads.length})</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st} className="capitalize">
                {st.toUpperCase()}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={refreshLeads}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary cursor-pointer"
          >
            <FiRefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Leads List */}
      {filteredLeads.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
          No matching leads found.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredLeads.map((lead) => {
            const cleanDigits = lead.phone.replace(/\D/g, "");
            const waPhone =
              cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;

            return (
              <article
                key={lead._id}
                className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-neutral-100 pb-4 lg:flex-row lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-lg font-extrabold text-brand-navy">
                        {lead.name}
                      </h2>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-bold uppercase ${
                          STATUS_BADGE[lead.status]
                        }`}
                      >
                        {lead.status}
                      </span>
                      {lead.source && (
                        <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-600">
                          {lead.source}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm font-semibold text-neutral-700">
                      <span className="text-brand-primary">{lead.service}</span>{" "}
                      • <span>{lead.city}</span>
                      {lead.propertySize ? ` • ${lead.propertySize}` : ""}
                      {lead.preferredDate ? ` • Date: ${lead.preferredDate}` : ""}
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      Received:{" "}
                      {new Date(lead.createdAt).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${lead.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-dark"
                    >
                      <FiPhoneCall className="h-3.5 w-3.5" />
                      <span>{lead.phone}</span>
                    </a>

                    <a
                      href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                        `Hello ${lead.name}, thank you for contacting 24 Housekeeping regarding ${lead.service} in ${lead.city}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-brand-navy/20 bg-brand-sky-light px-3.5 py-2 text-xs font-bold text-brand-navy hover:border-brand-primary"
                    >
                      <FaWhatsapp className="h-3.5 w-3.5 text-brand-primary" />
                      <span>WhatsApp</span>
                    </a>

                    <select
                      value={lead.status}
                      disabled={busyId === lead._id}
                      onChange={(e) =>
                        updateLead(lead._id, {
                          status: e.target.value as SerializedLead["status"],
                        })
                      }
                      aria-label={`Change status for ${lead.name}`}
                      className="rounded-lg border border-neutral-300 bg-white px-2.5 py-2 text-xs font-bold text-brand-navy focus:border-brand-sky focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          Mark: {st.toUpperCase()}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      disabled={busyId === lead._id}
                      onClick={() => deleteLead(lead._id)}
                      aria-label={`Delete lead ${lead.name}`}
                      className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 cursor-pointer"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {lead.notes && (
                  <p className="mt-3 rounded-lg bg-neutral-50 px-3.5 py-2 text-xs text-neutral-700">
                    <strong>Customer Note:</strong> {lead.notes}
                  </p>
                )}

                <div className="mt-3">
                  <label className="sr-only" htmlFor={`note-${lead._id}`}>
                    Supervisor Note
                  </label>
                  <input
                    id={`note-${lead._id}`}
                    type="text"
                    defaultValue={lead.adminNotes || ""}
                    placeholder="Add supervisor note (e.g. Quoted ₹3,499 for Sunday 10 AM) and press Tab/Blur to save..."
                    onBlur={(e) => {
                      if (e.target.value !== (lead.adminNotes || "")) {
                        updateLead(lead._id, { adminNotes: e.target.value });
                      }
                    }}
                    className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-800 focus:border-brand-sky focus:bg-white focus:outline-none"
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}