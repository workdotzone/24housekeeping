import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import TestimonialItem from "@/models/TestimonialItem";
import { requireAdmin } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    await connectMongo();
    const testimonials = await TestimonialItem.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({ success: true, testimonials });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to load testimonials." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const location = String(body?.location || "").trim();
    const service = String(body?.service || "").trim();
    const quote = String(body?.quote || "").trim();
    const rating = Math.min(5, Math.max(1, Number(body?.rating) || 5));
    const order = Number(body?.order) || 0;

    if (!name || !location || !service || !quote) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    await connectMongo();
    const created = await TestimonialItem.create({
      name,
      location,
      service,
      quote,
      rating,
      order,
      isActive: true,
    });

    return NextResponse.json({ success: true, testimonial: created }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to add testimonial." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const body = await request.json();
    const id = String(body?.id || "");
    if (!id) return NextResponse.json({ success: false, message: "ID required." }, { status: 400 });

    await connectMongo();
    const updated = await TestimonialItem.findByIdAndUpdate(
      id,
      { isActive: Boolean(body.isActive) },
      { new: true }
    ).lean();

    return NextResponse.json({ success: true, testimonial: updated });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to update testimonial." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, message: "ID required." }, { status: 400 });

    await connectMongo();
    await TestimonialItem.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: "Testimonial deleted." });
  } catch {
    return NextResponse.json({ success: false, message: "Failed to delete testimonial." }, { status: 500 });
  }
}