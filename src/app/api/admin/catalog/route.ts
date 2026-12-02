import { NextResponse } from "next/server";
import { requireAdminResponse } from "@/lib/admin-auth";
import { isBlobConfigured } from "@/lib/blob";
import { getCatalog } from "@/lib/catalog";
import { COLLECTIONS } from "@/data/collections";
import { PACKAGES } from "@/data/packages";

export async function GET() {
  const unauth = await requireAdminResponse();
  if (unauth) return unauth;

  try {
    const { destinations, packages, overrides } = await getCatalog();
    const builtInSlugs = new Set(PACKAGES.map((p) => p.slug));
    const deletedBuiltInPackages = PACKAGES.filter((p) =>
      overrides.deletedPackageSlugs.includes(p.slug)
    );

    return NextResponse.json({
      destinations,
      packages,
      collections: COLLECTIONS.map((c) => ({ slug: c.slug, title: c.shortTitle })),
      builtInSlugs: Array.from(builtInSlugs),
      customizedSlugs: Object.keys(overrides.packageOverrides),
      customSlugs: overrides.customPackages.map((p) => p.slug),
      deletedBuiltInPackages,
      blobConfigured: isBlobConfigured(),
      updatedAt: overrides.updatedAt,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load catalog." },
      { status: 500 }
    );
  }
}
