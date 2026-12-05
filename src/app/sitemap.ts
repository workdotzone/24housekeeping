import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import ServiceItem from "@/models/ServiceItem";
import LocationItem from "@/models/LocationItem";

export const dynamic = "force-dynamic";

function cleanSlug(raw: string, prefix: string): string {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(new RegExp(`^/?${prefix}/`), "")
    .replace(/^\/+|\/+$/g, "");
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
    const serviceRoutes: MetadataRoute.Sitemap = services
      .map((s) => {
        const slug = cleanSlug(s.slug, "services");
        if (!slug) return null;
        return {
          url: `${baseUrl}/services/${slug}`,
          lastModified: s.updatedAt ? new Date(s.updatedAt) : now,
          changeFrequency: "weekly" as const,
          priority: 0.9,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    // 3. Dynamic Location Pages (/locations/[city])
    const locationRoutes: MetadataRoute.Sitemap = locations
      .map((l) => {
        const slug = cleanSlug(l.slug, "locations");
        if (!slug) return null;
        return {
          url: `${baseUrl}/locations/${slug}`,
          lastModified: l.updatedAt ? new Date(l.updatedAt) : now,
          changeFrequency: "weekly" as const,
          priority: 0.9,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    return [...staticRoutes, ...serviceRoutes, ...locationRoutes];
  } catch (error) {
    console.error("Sitemap generation error:", error);
    return staticRoutes;
  }
}