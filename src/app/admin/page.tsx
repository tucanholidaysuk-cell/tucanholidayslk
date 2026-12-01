import type { Metadata } from "next";
import { AdminDashboard, type CatalogResponse } from "@/components/admin/AdminDashboard";
import type { BlobMediaItem } from "@/components/admin/DealEditorModal";
import { COLLECTIONS } from "@/data/collections";
import { PACKAGES } from "@/data/packages";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { isBlobConfigured, listBlobs } from "@/lib/blob";
import { getCatalog } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard | TuCan Holidays",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const configured = isAdminConfigured();
  const authenticated = await isAdminAuthenticated();

  let initialCatalog: CatalogResponse | null = null;
  let initialBlobs: BlobMediaItem[] = [];

  if (authenticated) {
    const [{ destinations, packages, overrides }, blobList] = await Promise.all([
      getCatalog(),
      isBlobConfigured() ? listBlobs("media/", 200) : Promise.resolve({ blobs: [] }),
    ]);

    initialCatalog = {
      destinations,
      packages,
      collections: COLLECTIONS.map((c) => ({ slug: c.slug, title: c.shortTitle })),
      builtInSlugs: PACKAGES.map((p) => p.slug),
      customizedSlugs: Object.keys(overrides.packageOverrides),
      customSlugs: overrides.customPackages.map((p) => p.slug),
      deletedBuiltInPackages: PACKAGES.filter((p) =>
        overrides.deletedPackageSlugs.includes(p.slug)
      ),
      blobConfigured: isBlobConfigured(),
      updatedAt: overrides.updatedAt,
    };

    initialBlobs = blobList.blobs
      .slice()
      .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
      .map((b) => ({
        url: b.url,
        pathname: b.pathname,
        size: b.size,
        uploadedAt:
          b.uploadedAt instanceof Date ? b.uploadedAt.toISOString() : String(b.uploadedAt),
      }));
  }

  return (
    <AdminDashboard
      initialAuthenticated={authenticated}
      adminConfigured={configured}
      initialCatalog={initialCatalog}
      initialBlobs={initialBlobs}
    />
  );
}
