import { NextResponse } from "next/server";
import { requireAdminResponse } from "@/lib/admin-auth";
import { deleteBlobs, isBlobConfigured, listBlobs } from "@/lib/blob";

export async function GET() {
  const unauth = await requireAdminResponse();
  if (unauth) return unauth;

  if (!isBlobConfigured()) {
    return NextResponse.json({ blobs: [], blobConfigured: false });
  }

  try {
    const result = await listBlobs("media/", 200);
    const blobs = result.blobs
      .slice()
      .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
      .map((b) => ({
        url: b.url,
        pathname: b.pathname,
        size: b.size,
        uploadedAt: b.uploadedAt,
      }));

    return NextResponse.json({ blobs, blobConfigured: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to list Blob media." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const unauth = await requireAdminResponse();
  if (unauth) return unauth;

  if (!isBlobConfigured()) {
    return NextResponse.json(
      { error: "Vercel Blob is not configured." },
      { status: 503 }
    );
  }

  let body: { url?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const url = typeof body.url === "string" ? body.url.trim() : "";
  if (!url || !url.includes("/media/")) {
    return NextResponse.json(
      { error: "Only media blobs can be deleted from the media library." },
      { status: 400 }
    );
  }

  await deleteBlobs(url);
  return NextResponse.json({ deleted: true });
}
