import { connectMongo } from "@/lib/mongodb";
import ServiceItem from "@/models/ServiceItem";
import ServicesManager, { SerializedService } from "@/components/admin/ServicesManager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  await connectMongo();
  const docs = await ServiceItem.find().sort({ order: 1, createdAt: -1 }).lean();

  const serialized: SerializedService[] = docs.map((d) => ({
    _id: String(d._id),
    slug: d.slug,
    title: d.title,
    category: d.category,
    price: d.price,
    summary: d.summary,
    image: d.image,
    highlights: d.highlights || [],
    order: d.order ?? 0,
    isActive: d.isActive !== false,
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
          Services Manager
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Only services added here will appear on your live website.
        </p>
      </div>
      <ServicesManager initialServices={serialized} />
    </div>
  );
}