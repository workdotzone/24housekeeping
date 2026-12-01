import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectMongo } from "@/lib/mongodb";
import ServiceItem from "@/models/ServiceItem";
import { requireAdmin } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    await connectMongo();
    const services = await ServiceItem.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({ success: true, services });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to load services." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const title = String(body?.title || "").trim();
    const rawSlug = String(body?.slug || title)
      .trim()
      .toLowerCase()
      .replace(/^\/services\//, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const price = String(body?.price || "").trim();
    const summary = String(body?.summary || "").trim();
    const category = String(body?.category || "Residential").trim();
    const image = String(body?.image || "/service1.png").trim();
    const imageAlt = String(
      body?.imageAlt || `${title} by 24housekeeping`
    ).trim();
    const highlights = Array.isArray(body?.highlights)
      ? body.highlights.map((h: string) => String(h).trim()).filter(Boolean)
      : String(body?.highlights || "")
          .split("\n")
          .map((h) => h.trim())
          .filter(Boolean);
    const order = Number(body?.order) || 0;

    if (!title || !rawSlug || !price || !summary) {
      return NextResponse.json(
        {
          success: false,
          message: "Title, slug, price, and summary are required.",
        },
        { status: 400 }
      );
    }

    await connectMongo();
    const created = await ServiceItem.create({
      slug: rawSlug,
      title,
      category,
      price,
      summary,
      image,
      imageAlt,
      highlights,
      order,
      isActive: true,
    });

    revalidatePath("/");
    revalidatePath("/services");
    revalidatePath(`/services/${rawSlug}`);

    return NextResponse.json({ success: true, service: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create service (slug must be unique).",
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
        { success: false, message: "Service ID required." },
        { status: 400 }
      );
    }

    const updates: Record<string, unknown> = {};
    if (typeof body.isActive === "boolean") updates.isActive = body.isActive;
    if (typeof body.title === "string") updates.title = body.title.trim();
    if (typeof body.price === "string") updates.price = body.price.trim();
    if (typeof body.summary === "string") updates.summary = body.summary.trim();
    if (typeof body.image === "string" && body.image.trim()) {
      updates.image = body.image.trim();
    }
    if (typeof body.imageAlt === "string" && body.imageAlt.trim()) {
      updates.imageAlt = body.imageAlt.trim();
    }

    await connectMongo();
    const updated = await ServiceItem.findByIdAndUpdate(id, updates, {
      new: true,
    }).lean();

    revalidatePath("/");
    revalidatePath("/services");
    if (updated?.slug) {
      revalidatePath(`/services/${updated.slug}`);
    }

    return NextResponse.json({ success: true, service: updated });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update service." },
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
        { success: false, message: "Service ID required." },
        { status: 400 }
      );
    }

    await connectMongo();
    await ServiceItem.findByIdAndDelete(id);

    revalidatePath("/");
    revalidatePath("/services");

    return NextResponse.json({ success: true, message: "Service deleted." });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete service." },
      { status: 500 }
    );
  }
}