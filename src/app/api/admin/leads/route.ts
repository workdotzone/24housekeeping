import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectMongo } from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { requireAdmin } from "@/lib/adminAuth";

export async function GET(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    await connectMongo();
    const leads = await Lead.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, leads });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to load leads." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body?.name || "").trim();
    const phone = String(body?.phone || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const service = String(body?.service || "Home Deep Cleaning").trim();
    const city = String(body?.city || body?.area || "Mumbai").trim();
    const propertySize = String(body?.propertySize || body?.bhk || "").trim();
    const preferredDate = String(body?.preferredDate || body?.date || "").trim();
    const notes = String(body?.notes || body?.message || "").trim();
    const source = String(body?.source || "Website Quote Form").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, message: "Please enter your name and phone number." },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    await connectMongo();

    const lead = await Lead.create({
      name,
      phone,
      email: email || undefined,
      service,
      city,
      propertySize: propertySize || undefined,
      preferredDate: preferredDate || undefined,
      notes: notes || undefined,
      source,
      status: "new",
    });

    revalidatePath("/admin");
    revalidatePath("/admin/leads");

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Our supervisor will call you within 15 minutes.",
        leadId: String(lead._id),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your request right now. Please call us directly.",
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
    const id = String(body?.id || "").trim();
    const status = String(body?.status || "").trim();

    if (!id || !status) {
      return NextResponse.json(
        { success: false, message: "Lead ID and status are required." },
        { status: 400 }
      );
    }

    await connectMongo();
    const updated = await Lead.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Lead not found." },
        { status: 404 }
      );
    }

    revalidatePath("/admin");
    revalidatePath("/admin/leads");

    return NextResponse.json({ success: true, lead: updated });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update lead." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  try {
    let id = new URL(request.url).searchParams.get("id");

    if (!id) {
      const body = await request.json().catch(() => null);
      id = body?.id ? String(body.id).trim() : null;
    }

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Lead ID is required." },
        { status: 400 }
      );
    }

    await connectMongo();
    const deleted = await Lead.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Lead not found." },
        { status: 404 }
      );
    }

    revalidatePath("/admin");
    revalidatePath("/admin/leads");

    return NextResponse.json({ success: true, message: "Lead deleted." });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to delete lead." },
      { status: 500 }
    );
  }
}