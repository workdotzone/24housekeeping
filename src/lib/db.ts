import { unstable_cache } from "next/cache";
import dbConnect from "@/lib/db";
import Service from "@/models/Service";
import Location from "@/models/Location";
import Faq from "@/models/Faq";
import Testimonial from "@/models/Testimonial";
import Client from "@/models/Client";
import Menu from "@/models/Menu";
import { SERVICES_DATA } from "@/data/servicesData";
import { LOCATIONS_DATA } from "@/data/locationsData";
import { ALL_FAQS } from "@/data/faqData";
import { TESTIMONIALS } from "@/data/homeData";

export const TAGS = {
  services: "services",
  locations: "locations",
  faqs: "faqs",
  testimonials: "testimonials",
  clients: "clients",
  menus: "menus",
} as const;

/** Fetch active services from MongoDB (falls back to curated static data if DB is empty) */
export const getServices = unstable_cache(
  async () => {
    try {
      await dbConnect();
      const docs = await Service.find({ isActive: true })
        .sort({ order: 1, createdAt: 1 })
        .lean();

      if (docs.length > 0) {
        return docs.map((d) => ({
          id: String(d._id),
          slug: d.slug,
          title: d.h1 || d.title,
          shortTitle: d.title,
          shortDescription: d.shortDescription,
          fullContent: d.fullContent,
          image: d.image || "/banner.png",
          imageAlt: d.imageAlt || d.title,
          metaTitle: d.metaTitle || `${d.title} | 24 Housekeeping`,
          metaDescription: d.metaDescription || d.shortDescription,
          quickAnswer: d.quickAnswer || d.shortDescription,
          keywords: d.keywords || [],
          faqs: d.faqs || [],
        }));
      }
    } catch (err) {
      console.warn("getServices DB fallback:", err);
    }

    return SERVICES_DATA.map((s) => ({
      id: s.slug,
      slug: s.slug,
      title: s.title,
      shortTitle: s.shortTitle,
      shortDescription: s.heroSummary,
      fullContent: s.quickAnswer,
      image: "/banner.png",
      imageAlt: s.title,
      metaTitle: s.metaTitle,
      metaDescription: s.metaDescription,
      quickAnswer: s.quickAnswer,
      keywords: [],
      faqs: s.faqs,
    }));
  },
  ["hk-services-list"],
  { tags: [TAGS.services], revalidate: 3600 }
);

/** Fetch single service by slug */
export async function getServiceBySlugLive(slug: string) {
  const all = await getServices();
  return all.find((s) => s.slug === slug) ?? null;
}

/** Fetch active locations from MongoDB (falls back to static locationsData) */
export const getLocations = unstable_cache(
  async () => {
    try {
      await dbConnect();
      const docs = await Location.find({ isActive: true })
        .sort({ name: 1 })
        .lean();

      if (docs.length > 0) {
        return docs.map((d) => ({
          id: String(d._id),
          slug: d.slug,
          name: d.name,
          heading: d.heading || `Housekeeping Services in ${d.name}`,
          shortDescription: d.shortDescription,
          detailedContent: d.detailedContent,
          metaTitle: d.metaTitle || `Housekeeping & Deep Cleaning in ${d.name} | 24 Housekeeping`,
          metaDescription: d.metaDescription || d.shortDescription,
        }));
      }
    } catch (err) {
      console.warn("getLocations DB fallback:", err);
    }

    return LOCATIONS_DATA.map((l) => ({
      id: l.slug,
      slug: l.slug,
      name: l.name,
      heading: `Home Deep Cleaning & Housekeeping Services in ${l.name}`,
      shortDescription: l.heroSummary,
      detailedContent: l.localInsight,
      metaTitle: l.metaTitle,
      metaDescription: l.metaDescription,
    }));
  },
  ["hk-locations-list"],
  { tags: [TAGS.locations], revalidate: 3600 }
);

/** Fetch FAQs (optional filter by serviceSlug or locationSlug) */
export const getFaqs = unstable_cache(
  async (filter?: { serviceSlug?: string; locationSlug?: string }) => {
    try {
      await dbConnect();
      const query: Record<string, unknown> = {};
      if (filter?.serviceSlug) query.serviceSlug = filter.serviceSlug;
      if (filter?.locationSlug) query.locationSlug = filter.locationSlug;

      const docs = await Faq.find(query).sort({ createdAt: 1 }).lean();
      if (docs.length > 0) {
        return docs.map((d) => ({
          question: d.question,
          answer: d.answer,
        }));
      }
    } catch (err) {
      console.warn("getFaqs DB fallback:", err);
    }

    return ALL_FAQS;
  },
  ["hk-faqs-list"],
  { tags: [TAGS.faqs], revalidate: 3600 }
);

/** Fetch Testimonials from MongoDB (falls back to homeData TESTIMONIALS) */
export const getTestimonials = unstable_cache(
  async (serviceSlug?: string) => {
    try {
      await dbConnect();
      const query = serviceSlug ? { serviceSlug } : {};
      const docs = await Testimonial.find(query).sort({ createdAt: -1 }).lean();

      if (docs.length > 0) {
        return docs.map((d) => ({
          name: d.name,
          location: d.designation,
          service: d.service,
          rating: d.rating ?? 5,
          quote: d.text,
        }));
      }
    } catch (err) {
      console.warn("getTestimonials DB fallback:", err);
    }

    return TESTIMONIALS.map((t) => ({ ...t, rating: 5 }));
  },
  ["hk-testimonials-list"],
  { tags: [TAGS.testimonials], revalidate: 3600 }
);

/** Fetch Client Logos */
export const getClients = unstable_cache(
  async () => {
    try {
      await dbConnect();
      const docs = await Client.find().sort({ createdAt: -1 }).lean();
      return docs.map((d) => ({
        id: String(d._id),
        name: d.name,
        image: d.image,
      }));
    } catch {
      return [];
    }
  },
  ["hk-clients-list"],
  { tags: [TAGS.clients], revalidate: 3600 }
);

/** Fetch Dynamic Navbar Menus */
export const getMenus = unstable_cache(
  async () => {
    try {
      await dbConnect();
      const docs = await Menu.find().sort({ createdAt: 1 }).lean();
      return docs.map((d) => ({
        id: String(d._id),
        name: d.name,
        slug: d.slug,
        category: d.category as "Page" | "Service",
      }));
    } catch {
      return [];
    }
  },
  ["hk-menus-list"],
  { tags: [TAGS.menus], revalidate: 3600 }
);