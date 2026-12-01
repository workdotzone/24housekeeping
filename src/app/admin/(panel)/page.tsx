import Link from "next/link";
import {
  FiUsers,
  FiPhoneCall,
  FiCheckCircle,
  FiClock,
  FiArrowRight,
  FiLayers,
  FiMapPin,
} from "react-icons/fi";
import { connectMongo } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { TWELVE_SERVICES } from "@/data/homeServices12";
import { LOCATIONS_DATA } from "@/data/locationsData";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await connectMongo();

  const [
    totalLeads,
    newLeads,
    bookedLeads,
    completedLeads,
    recentLeads,
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: "new" }),
    Lead.countDocuments({ status: "booked" }),
    Lead.countDocuments({ status: "completed" }),
    Lead.find().sort({ createdAt: -1 }).limit(8).lean(),
  ]);

  const stats = [
    {
      label: "Total Inquiries",
      value: totalLeads,
      icon: FiUsers,
      accent: "border-t-brand-navy text-brand-navy",
    },
    {
      label: "New (Callback Pending)",
      value: newLeads,
      icon: FiClock,
      accent: "border-t-brand-primary text-brand-primary",
    },
    {
      label: "Confirmed Bookings",
      value: bookedLeads,
      icon: FiPhoneCall,
      accent: "border-t-brand-sky text-brand-sky",
    },
    {
      label: "Completed Jobs",
      value: completedLeads,
      icon: FiCheckCircle,
      accent: "border-t-emerald-600 text-emerald-700",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
            Operations Dashboard
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Live overview of customer quote requests, bookings, and website content.
          </p>
        </div>
        <Link
          href="/admin/leads"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-brand-dark transition-colors"
        >
          <span>Manage All Leads</span>
          <FiArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`rounded-2xl border border-neutral-200 border-t-4 bg-white p-5 shadow-xs ${stat.accent}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  {stat.label}
                </span>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 text-3xl font-extrabold text-brand-navy">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Quick Content Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
              <FiLayers className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-brand-navy">
                {TWELVE_SERVICES.length} Active Services
              </p>
              <p className="text-xs text-neutral-500">
                Residential &amp; Commercial packages live
              </p>
            </div>
          </div>
          <Link
            href="/admin/services"
            className="text-xs font-bold text-brand-primary hover:underline"
          >
            Manage →
          </Link>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-sky-light text-brand-sky">
              <FiMapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-brand-navy">
                {LOCATIONS_DATA.length} Covered Cities &amp; Hubs
              </p>
              <p className="text-xs text-neutral-500">
                Mumbai, Thane, Navi Mumbai, Palghar &amp; Pune
              </p>
            </div>
          </div>
          <Link
            href="/admin/locations"
            className="text-xs font-bold text-brand-primary hover:underline"
          >
            Manage →
          </Link>
        </div>
      </div>

      {/* Recent Leads Table */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h2 className="text-base font-extrabold text-brand-navy">
            Latest Quote Inquiries
          </h2>
          <Link
            href="/admin/leads"
            className="text-xs font-bold text-brand-primary hover:underline"
          >
            View all →
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <div className="p-8 text-center text-sm text-neutral-500">
            No quote requests yet. Inquiries submitted on the website will appear here automatically.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-50 text-xs font-bold uppercase text-neutral-600">
                <tr>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Phone</th>
                  <th className="px-5 py-3">Service</th>
                  <th className="px-5 py-3">Area</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {recentLeads.map((lead) => (
                  <tr key={String(lead._id)} className="hover:bg-neutral-50">
                    <td className="px-5 py-3.5 font-bold text-brand-navy">
                      {lead.name}
                    </td>
                    <td className="px-5 py-3.5">
                      <a
                        href={`tel:${lead.phone}`}
                        className="font-semibold text-brand-sky hover:underline"
                      >
                        {lead.phone}
                      </a>
                    </td>
                    <td className="px-5 py-3.5 text-neutral-700">{lead.service}</td>
                    <td className="px-5 py-3.5 text-neutral-700">{lead.city}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-block rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-bold capitalize text-brand-primary">
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}