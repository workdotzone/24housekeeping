import { HOME_SERVICE_PRIORITY, SERVICES_DATA } from "@/data/servicesData";
import { SITE } from "@/config/site";

export interface ServiceCard {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

interface DatabaseService {
  _id?: unknown;
  slug: string;
  title: string;
  category?: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  highlights?: string[];
}

function normalizeServiceSlug(raw: string): string {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/^\/?services\//, "")
    .replace(/^\/+|\/+$/g, "");
}

function categoryForSlug(slug: string): string {
  if (slug === "corporate-housekeeping") return "Commercial";
  if (slug.includes("sofa") || slug.includes("mattress")) return "Fabric Care";
  if (slug.includes("kitchen")) return "Kitchen Care";
  if (slug.includes("bathroom")) return "Bathroom Care";
  if (slug.includes("floor") || slug.includes("marble")) return "Floor Care";
  if (slug.includes("move-in")) return "Relocation";
  if (slug.includes("water-tank")) return "Water Hygiene";
  if (slug.includes("renovation")) return "After-Work Cleaning";
  return "Residential";
}

export function getServiceCatalog(
  databaseServices: readonly DatabaseService[],
  limit?: number
): ServiceCard[] {
  const servicesBySlug = new Map<string, ServiceCard>();

  for (const service of SERVICES_DATA) {
    servicesBySlug.set(service.slug, {
      id: service.slug,
      slug: `/services/${service.slug}`,
      title: service.title,
      category: service.category || categoryForSlug(service.slug),
      summary: service.heroSummary,
      image: "/service1.png",
      imageAlt: `${service.shortTitle} by ${SITE.alternateName} in Mumbai`,
      highlights: service.inclusions,
    });
  }

  for (const service of databaseServices) {
    const slug = normalizeServiceSlug(service.slug);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) continue;

    servicesBySlug.set(slug, {
      id: String(service._id || slug),
      slug: `/services/${slug}`,
      title: service.title,
      category: service.category || categoryForSlug(slug),
      summary: service.summary,
      image: service.image || "/service1.png",
      imageAlt:
        service.imageAlt || `${service.title} by ${SITE.alternateName} in Mumbai`,
      highlights: Array.isArray(service.highlights) ? service.highlights : [],
    });
  }

  const prioritized = HOME_SERVICE_PRIORITY.flatMap((slug) => {
    const service = servicesBySlug.get(slug);
    return service ? [service] : [];
  });
  const prioritizedSlugs = new Set<string>(HOME_SERVICE_PRIORITY);
  const remaining = Array.from(servicesBySlug.entries())
    .filter(([slug]) => !prioritizedSlugs.has(slug))
    .map(([, service]) => service);
  const catalog = [...prioritized, ...remaining];

  return typeof limit === "number" ? catalog.slice(0, limit) : catalog;
}
