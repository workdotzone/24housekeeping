import { connectMongo } from "@/lib/mongodb";
import LocationItem from "@/models/LocationItem";
import LocationsManager, {
  SerializedLocation,
} from "@/components/admin/LocationsManager";

export const dynamic = "force-dynamic";

export default async function AdminLocationsPage() {
  await connectMongo();
  const docs = await LocationItem.find()
    .sort({ order: 1, createdAt: -1 })
    .lean();

  const serialized: SerializedLocation[] = docs.map((d) => ({
    _id: String(d._id),
    slug: d.slug,
    name: d.name,
    region: d.region || "Mumbai MMR",
    responseTime: d.responseTime || "Same-Day Dispatch",
    heroSummary: d.heroSummary,
    localInsight: d.localInsight,
    nearbyLocalities: d.nearbyLocalities || [],
    order: d.order ?? 0,
    isActive: d.isActive !== false,
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
          Locations Manager
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Only locations added here will appear on /locations and /locations/[city].
        </p>
      </div>
      <LocationsManager initialLocations={serialized} />
    </div>
  );
}