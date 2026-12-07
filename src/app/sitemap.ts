import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import ServiceItem from "@/models/ServiceItem";
import LocationItem from "@/models/LocationItem";
import { ALL_LOCATIONS_DATA } from "@/data/locationsData";
import { SERVICES_DATA } from "@/data/servicesData";

export const dynamic = "force-dynamic";

function cleanSlug(
  raw: string,
  prefix: "services" | "locations"
): string | null {
  const slug = String(raw || "")
    .trim()
    .toLowerCase()
    .replace(new RegExp(`^/?${prefix}/`), "")
    .replace(/^\/+|\/+$/g, "");

  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : null;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE.domain.replace(/\/+$/, "");
  const now = new Date();

  // 1. Core Static Routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const serviceRoutesByUrl = new Map<
    string,
    MetadataRoute.Sitemap[number]
  >();
  const locationRoutesByUrl = new Map<
    string,
    MetadataRoute.Sitemap[number]
  >();

  for (const service of SERVICES_DATA) {
    const slug = cleanSlug(service.slug, "services");
    if (!slug) continue;

    const url = `${baseUrl}/services/${slug}`;
    serviceRoutesByUrl.set(url, {
      url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  for (const location of ALL_LOCATIONS_DATA) {
    const slug = cleanSlug(location.slug, "locations");
    if (!slug) continue;

    const url = `${baseUrl}/locations/${slug}`;
    locationRoutesByUrl.set(url, {
      url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  try {
    await connectMongo();

    const [services, locations] = await Promise.all([
      ServiceItem.find({ isActive: true })
        .select("slug updatedAt")
        .sort({ order: 1 })
        .lean(),
      LocationItem.find({ isActive: true })
        .select("slug updatedAt")
        .sort({ order: 1 })
        .lean(),
    ]);

    // 2. Dynamic Service Pages (/services/[slug])
    for (const service of services) {
      const slug = cleanSlug(service.slug, "services");
      if (!slug) continue;

      const url = `${baseUrl}/services/${slug}`;
      serviceRoutesByUrl.set(url, {
        url,
        lastModified: service.updatedAt ? new Date(service.updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }

    // 3. Dynamic Location Pages (/locations/[city])
    for (const location of locations) {
      const slug = cleanSlug(location.slug, "locations");
      if (!slug) continue;

      const url = `${baseUrl}/locations/${slug}`;
      locationRoutesByUrl.set(url, {
        url,
        lastModified: location.updatedAt ? new Date(location.updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }
  } catch (error) {
    console.error("Sitemap generation error:", error);
  }

  return [
    ...staticRoutes,
    ...serviceRoutesByUrl.values(),
    ...locationRoutesByUrl.values(),
  ];
}