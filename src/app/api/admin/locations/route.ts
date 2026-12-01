import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import LocationItem from "@/models/LocationItem";
import { requireAdmin } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    await connectMongo();
    const locations = await LocationItem.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({ success: true, locations });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to load locations." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const slug = String(body?.slug || name)
      .trim()
      .toLowerCase()
      .replace(/^\/locations\//, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const region = String(body?.region || "Mumbai MMR").trim();
    const responseTime = String(body?.responseTime || "Same-Day Dispatch").trim();
    const heroSummary = String(body?.heroSummary || "").trim();
    const localInsight = String(body?.localInsight || "").trim();
    const nearbyLocalities = Array.isArray(body?.nearbyLocalities)
      ? body.nearbyLocalities.map((a: string) => String(a).trim()).filter(Boolean)
      : String(body?.nearbyLocalities || "")
          .split(/[\n,]/)
          .map((a) => a.trim())
          .filter(Boolean);
    const metaTitle =
      String(body?.metaTitle || "").trim() ||
      `Home Deep Cleaning & Housekeeping Services in ${name} | 24 Housekeeping`;
    const metaDescription =
      String(body?.metaDescription || "").trim() || heroSummary;
    const order = Number(body?.order) || 0;

    if (!name || !slug || !heroSummary || !localInsight) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, slug, hero summary, and local insight are required.",
        },
        { status: 400 }
      );
    }

    await connectMongo();
    const created = await LocationItem.create({
      slug,
      name,
      region,
      responseTime,
      heroSummary,
      localInsight,
      nearbyLocalities,
      metaTitle,
      metaDescription,
      order,
      isActive: true,
    });

    return NextResponse.json({ success: true, location: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create location (slug must be unique).",
      },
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
        { success: false, message: "Location ID required." },
        { status: 400 }
      );
    }

    const updates: Record<string, unknown> = {};
    if (typeof body.isActive === "boolean") updates.isActive = body.isActive;
    if (typeof body.name === "string") updates.name = body.name.trim();
    if (typeof body.region === "string") updates.region = body.region.trim();
    if (typeof body.responseTime === "string")
      updates.responseTime = body.responseTime.trim();

    await connectMongo();
    const updated = await LocationItem.findByIdAndUpdate(id, updates, {
      new: true,
    }).lean();

    return NextResponse.json({ success: true, location: updated });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update location." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Location ID required." },
        { status: 400 }
      );
    }

    await connectMongo();
    await LocationItem.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Location deleted." });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete location." },
      { status: 500 }
    );
  }
}