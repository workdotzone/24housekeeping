import { connectMongo } from "@/lib/mongodb";
import FaqItem, { FaqScope } from "@/models/FaqItem";

function normalizeSlug(slug?: string): string {
  return (
    (slug || "all")
      .trim()
      .toLowerCase()
      .replace(/^\/?(services|locations)\//, "")
      .replace(/^\/+|\/+$/g, "") || "all"
  );
}

export async function getScopedFaqs(params: {
  scope: FaqScope;
  slug?: string;
}): Promise<{ question: string; answer: string; category?: string }[]> {
  const cleanSlug = normalizeSlug(params.slug);

  try {
    await connectMongo();

    const query: Record<string, unknown> = {
      scope: params.scope,
      isActive: true,
    };

    if (params.scope === "service" || params.scope === "location") {
      if (cleanSlug !== "all") {
        query.targetSlug = { $in: [cleanSlug, "all"] };
      } else {
        query.targetSlug = "all";
      }
    }

    const dbFaqs = await FaqItem.find(query)
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return dbFaqs.map((item) => ({
      question: item.question,
      answer: item.answer,
      category: item.category || "General",
    }));
  } catch {
    return [];
  }
}