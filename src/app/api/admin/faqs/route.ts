import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import FaqItem, { FaqScope } from "@/models/FaqItem";
import { requireAdmin } from "@/lib/adminAuth";

const VALID_SCOPES: FaqScope[] = ["global", "home", "service", "location"];

function cleanTargetSlug(scope: FaqScope, rawSlug: unknown): string {
  if (scope === "global" || scope === "home") return "all";
  const cleaned = String(rawSlug || "all")
    .trim()
    .toLowerCase()
    .replace(/^\/?(services|locations)\//, "")
    .replace(/^\/+|\/+$/g, "");
  return cleaned || "all";
}

export async function GET(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    await connectMongo();
    const { searchParams } = new URL(request.url);
    const scope = searchParams.get("scope");
    const slug = searchParams.get("slug");

    const filter: Record<string, unknown> = {};
    if (scope && scope !== "all" && VALID_SCOPES.includes(scope as FaqScope)) {
      filter.scope = scope;
    }
    if (slug && slug !== "all") {
      filter.targetSlug = slug.trim().toLowerCase();
    }

    const faqs = await FaqItem.find(filter)
      .sort({ scope: 1, targetSlug: 1, order: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, faqs });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to load FAQs." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const question = String(body?.question || "").trim();
    const answer = String(body?.answer || "").trim();
    const scopeInput = String(body?.scope || "global") as FaqScope;
    const scope: FaqScope = VALID_SCOPES.includes(scopeInput)
      ? scopeInput
      : "global";
    const targetSlug = cleanTargetSlug(scope, body?.targetSlug);
    const category = String(body?.category || "General").trim() || "General";
    const order = Number(body?.order) || 0;
    const isActive = body?.isActive !== false;

    if (!question || !answer) {
      return NextResponse.json(
        { success: false, message: "Question and answer are required." },
        { status: 400 }
      );
    }

    await connectMongo();
    const created = await FaqItem.create({
      question,
      answer,
      scope,
      targetSlug,
      category,
      order,
      isActive,
    });

    return NextResponse.json({ success: true, faq: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to create FAQ." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const id = String(body?.id || "");
    if (!id) {
      return NextResponse.json(
        { success: false, message: "FAQ ID is required." },
        { status: 400 }
      );
    }

    const updates: Record<string, unknown> = {};
    if (typeof body.question === "string") updates.question = body.question.trim();
    if (typeof body.answer === "string") updates.answer = body.answer.trim();
    if (typeof body.category === "string")
      updates.category = body.category.trim() || "General";
    if (typeof body.order === "number") updates.order = body.order;
    if (typeof body.isActive === "boolean") updates.isActive = body.isActive;

    if (body.scope && VALID_SCOPES.includes(body.scope as FaqScope)) {
      updates.scope = body.scope;
      updates.targetSlug = cleanTargetSlug(body.scope as FaqScope, body.targetSlug);
    } else if (typeof body.targetSlug === "string") {
      updates.targetSlug = body.targetSlug.trim().toLowerCase() || "all";
    }

    await connectMongo();
    const updated = await FaqItem.findByIdAndUpdate(id, updates, {
      new: true,
    }).lean();

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "FAQ not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, faq: updated });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update FAQ." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, message: "FAQ ID is required." },
        { status: 400 }
      );
    }

    await connectMongo();
    await FaqItem.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "FAQ deleted." });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete FAQ." },
      { status: 500 }
    );
  }
}