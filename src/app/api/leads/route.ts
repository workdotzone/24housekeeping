import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Lead from "@/models/Lead";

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