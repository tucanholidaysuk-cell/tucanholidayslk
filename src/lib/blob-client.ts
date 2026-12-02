import { upload as uploadBlobClient } from "@vercel/blob/client";

export type BlobUploadFolder = "packages" | "destinations" | "general";

export async function uploadImageToBlob(
  file: File,
  folder: BlobUploadFolder
): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file (JPG, PNG, WebP, AVIF, or GIF).");
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error("Image must be smaller than 20 MB.");
  }

  const safeName =
    file.name
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "image.jpg";
  const pathname = `media/${folder}/${Date.now()}-${safeName}`;

  const blob = await uploadBlobClient(pathname, file, {
    access: "public",
    handleUploadUrl: "/api/admin/blob-upload",
    contentType: file.type,
    multipart: file.size > 4 * 1024 * 1024,
  });

  return blob.url;
}
