import { connectMongo } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import LeadsManager, { SerializedLead } from "@/components/admin/LeadsManager";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  await connectMongo();
  const rawLeads = await Lead.find().sort({ createdAt: -1 }).lean();

  const serializedLeads: SerializedLead[] = rawLeads.map((doc) => ({
    _id: String(doc._id),
    name: doc.name,
    phone: doc.phone,
    email: doc.email,
    service: doc.service,
    city: doc.city,
    propertySize: doc.propertySize,
    preferredDate: doc.preferredDate,
    notes: doc.notes,
    source: doc.source,
    status: doc.status,
    adminNotes: doc.adminNotes,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString(),
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
          Leads &amp; Quote Requests
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Call or WhatsApp customers directly, update booking statuses, and save supervisor notes.
        </p>
      </div>

      <LeadsManager initialLeads={serializedLeads} />
    </div>
  );
}