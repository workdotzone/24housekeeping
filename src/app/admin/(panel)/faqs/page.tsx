import { connectMongo } from "@/lib/mongodb";
import FaqItem, { FaqScope } from "@/models/FaqItem";
import FaqsManager, { SerializedFaq } from "@/components/admin/FaqsManager";
import { TWELVE_SERVICES } from "@/data/homeServices12";
import { LOCATIONS_DATA } from "@/data/locationsData";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  await connectMongo();
  const docs = await FaqItem.find()
    .sort({ scope: 1, targetSlug: 1, order: 1, createdAt: -1 })
    .lean();

  const serialized: SerializedFaq[] = docs.map((d) => ({
    _id: String(d._id),
    question: d.question,
    answer: d.answer,
    scope: d.scope as FaqScope,
    targetSlug: d.targetSlug,
    category: d.category || "General",
    order: d.order ?? 0,
    isActive: d.isActive !== false,
  }));

  const serviceSlugs = TWELVE_SERVICES.map((s) => ({
    slug: s.slug.replace(/^\/services\//, ""),
    label: s.title,
  }));

  const locationSlugs = LOCATIONS_DATA.map((l) => ({
    slug: l.slug,
    label: l.name,
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
          FAQ Manager (All Pages &amp; Slugs)
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Add, edit, or toggle FAQs for the Main FAQ page, Home page, specific
          Service slugs, or specific Location slugs.
        </p>
      </div>

      <FaqsManager
        initialFaqs={serialized}
        serviceSlugs={serviceSlugs}
        locationSlugs={locationSlugs}
      />
    </div>
  );
}