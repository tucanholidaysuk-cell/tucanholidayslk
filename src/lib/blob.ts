import {
  del,
  head,
  list,
  put,
  type BlobAccessType,
  type HeadBlobResult,
  type ListBlobResult,
  type PutBlobResult,
} from "@vercel/blob";

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function assertBlobConfigured(): void {
  if (!isBlobConfigured()) {
    throw new Error(
      "Vercel Blob is not configured. Set BLOB_READ_WRITE_TOKEN in your environment."
    );
  }
}

export interface UploadBlobOptions {
  access?: BlobAccessType;
  addRandomSuffix?: boolean;
  allowOverwrite?: boolean;
  contentType?: string;
}

/**
 * Uploads content or a file to Vercel Blob storage from server-side code.
 */
export async function uploadToBlob(
  pathname: string,
  body: Parameters<typeof put>[1],
  options: UploadBlobOptions = {}
): Promise<PutBlobResult> {
  assertBlobConfigured();

  return put(pathname, body, {
    access: options.access ?? "public",
    addRandomSuffix: options.addRandomSuffix ?? true,
    allowOverwrite: options.allowOverwrite,
    contentType: options.contentType,
  });
}

/**
 * Lists blobs stored in the configured Vercel Blob store.
 */
export async function listBlobs(prefix?: string, limit = 100): Promise<ListBlobResult> {
  assertBlobConfigured();
  return list({ prefix, limit });
}

/**
 * Retrieves metadata for a blob by its URL or pathname.
 */
export async function getBlobMetadata(urlOrPathname: string): Promise<HeadBlobResult> {
  assertBlobConfigured();
  return head(urlOrPathname);
}

/**
 * Deletes one or more blobs by URL or pathname.
 */
export async function deleteBlobs(urlOrPathname: string | string[]): Promise<void> {
  assertBlobConfigured();
  await del(urlOrPathname);
}
