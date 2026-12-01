import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";

export async function POST(request: Request) {
  const authError = await requireAdmin(request);
  if (authError) return authError;

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    return NextResponse.json(
      { success: false, message: "IMAGEKIT_PRIVATE_KEY is missing in .env.local" },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "/24housekeeping/services");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { success: false, message: "Please select a valid image file." },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { success: false, message: "Only image files (PNG, JPG, WebP) are allowed." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const base64File = `data:${file.type};base64,${Buffer.from(bytes).toString("base64")}`;

    const ikForm = new FormData();
    ikForm.append("file", base64File);
    ikForm.append("fileName", file.name.replace(/[^a-zA-Z0-9._-]/g, "-"));
    ikForm.append("folder", folder);
    ikForm.append("useUniqueFileName", "true");

    const authHeader = `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`;

    const ikRes = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: {
        Authorization: authHeader,
      },
      body: ikForm,
    });

    const ikData = await ikRes.json();

    if (!ikRes.ok || !ikData?.url) {
      return NextResponse.json(
        {
          success: false,
          message: ikData?.message || "ImageKit upload failed.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      url: ikData.url,
      fileId: ikData.fileId,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Image upload error. Please try again." },
      { status: 500 }
    );
  }
}