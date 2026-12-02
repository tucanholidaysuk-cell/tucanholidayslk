import { NextResponse } from "next/server";
import { requireAdminResponse } from "@/lib/admin-auth";
import { isBlobConfigured, uploadToBlob } from "@/lib/blob";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  const unauth = await requireAdminResponse();
  if (unauth) return unauth;

  if (!isBlobConfigured()) {
    return NextResponse.json(
      { error: "Vercel Blob is not configured (missing BLOB_READ_WRITE_TOKEN)." },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Expected multipart/form-data upload." }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image file provided." }, { status: 400 });
  }

  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Unsupported image format. Please upload JPG, PNG, WebP, AVIF, or GIF." },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "Image must be smaller than 5 MB." },
      { status: 400 }
    );
  }

  const rawFolder = String(formData.get("folder") || "general");
  const folder =
    rawFolder === "destinations" || rawFolder === "packages" ? rawFolder : "general";

  const safeName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "") || "image.jpg";

  const pathname = `media/${folder}/${Date.now()}-${safeName}`;
  try {
    const blob = await uploadToBlob(pathname, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type,
    });

    return NextResponse.json({
      url: blob.url,
      pathname: blob.pathname,
      contentType: blob.contentType,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Blob upload failed." },
      { status: 500 }
    );
  }
}
