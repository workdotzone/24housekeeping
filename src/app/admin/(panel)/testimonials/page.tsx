import { connectMongo } from "@/lib/mongodb";
import TestimonialItem from "@/models/TestimonialItem";
import TestimonialsManager, {
  SerializedTestimonial,
} from "@/components/admin/TestimonialsManager";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  await connectMongo();
  const docs = await TestimonialItem.find().sort({ order: 1, createdAt: -1 }).lean();

  const serialized: SerializedTestimonial[] = docs.map((d) => ({
    _id: String(d._id),
    name: d.name,
    location: d.location,
    service: d.service,
    quote: d.quote,
    rating: d.rating || 5,
    order: d.order ?? 0,
    isActive: d.isActive !== false,
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
          Testimonials Manager
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Only reviews added here will appear on your live website.
        </p>
      </div>
      <TestimonialsManager initialTestimonials={serialized} />
    </div>
  );
}