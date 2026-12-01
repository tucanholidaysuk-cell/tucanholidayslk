import { NextResponse } from "next/server";
import { DESTINATIONS } from "@/data/destinations";
import { PACKAGES, type TourPackage } from "@/data/packages";
import { requireAdminResponse } from "@/lib/admin-auth";
import {
  computePriceBracket,
  loadCatalogOverrides,
  mergePackages,
  saveCatalogOverrides,
} from "@/lib/catalog";
import { revalidateCatalogPaths } from "@/lib/revalidate";

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const unauth = await requireAdminResponse();
  if (unauth) return unauth;

  const { slug } = await context.params;
  let body: Partial<TourPackage> & { reset?: boolean; restore?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const overrides = await loadCatalogOverrides();
  const isBuiltIn = PACKAGES.some((p) => p.slug === slug);
  const customIdx = overrides.customPackages.findIndex((p) => p.slug === slug);

  if (!isBuiltIn && customIdx === -1) {
    return NextResponse.json({ error: "Package not found." }, { status: 404 });
  }

  if (isBuiltIn && body.restore) {
    overrides.deletedPackageSlugs = overrides.deletedPackageSlugs.filter((s) => s !== slug);
    const saved = await saveCatalogOverrides(overrides);
    revalidateCatalogPaths([`/packages/${slug}`]);
    const pkg = mergePackages(saved).find((p) => p.slug === slug);
    return NextResponse.json({ package: pkg });
  }

  if (isBuiltIn && body.reset) {
    delete overrides.packageOverrides[slug];
    overrides.deletedPackageSlugs = overrides.deletedPackageSlugs.filter((s) => s !== slug);
    const saved = await saveCatalogOverrides(overrides);
    revalidateCatalogPaths([`/packages/${slug}`]);
    const pkg = mergePackages(saved).find((p) => p.slug === slug);
    return NextResponse.json({ package: pkg });
  }

  const { reset: _r, restore: _rs, slug: _s, ...patch } = body;
  void _r;
  void _rs;
  void _s;

  if (patch.destinationSlug) {
    const dest = DESTINATIONS.find((d) => d.slug === patch.destinationSlug);
    if (dest) {
      patch.destinationName = dest.shortName;
      patch.artwork = dest.artwork;
    }
  }

  if (patch.priceLkr !== undefined) {
    const numPrice = Number(patch.priceLkr);
    if (!Number.isFinite(numPrice) || numPrice <= 0) {
      return NextResponse.json({ error: "Price must be a positive number." }, { status: 400 });
    }
    patch.priceLkr = Math.round(numPrice);
    patch.priceBracket = computePriceBracket(patch.priceLkr);
  }

  if (patch.nights !== undefined) {
    const n = Number(patch.nights);
    if (Number.isFinite(n) && n > 0) {
      patch.nights = Math.round(n);
    }
  }

  if (patch.imageUrl !== undefined) {
    patch.imageUrl = typeof patch.imageUrl === "string" && patch.imageUrl.trim()
      ? patch.imageUrl.trim()
      : undefined;
  }

  if (isBuiltIn) {
    const prev = overrides.packageOverrides[slug] ?? {};
    const mergedPatch: Partial<TourPackage> = {
      ...prev,
      ...patch,
    };
    if (!patch.imageUrl && "imageUrl" in patch) {
      mergedPatch.imageUrl = undefined;
    }
    overrides.packageOverrides[slug] = mergedPatch;
  } else {
    const current = overrides.customPackages[customIdx];
    overrides.customPackages[customIdx] = {
      ...current,
      ...patch,
      slug: current.slug,
      fiveCs: patch.fiveCs ? { ...current.fiveCs, ...patch.fiveCs } : current.fiveCs,
    };
  }

  const saved = await saveCatalogOverrides(overrides);
  const updated = mergePackages(saved).find((p) => p.slug === slug);
  revalidateCatalogPaths([
    `/packages/${slug}`,
    ...(updated ? [`/destinations/${updated.destinationSlug}`] : []),
  ]);

  return NextResponse.json({ package: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const unauth = await requireAdminResponse();
  if (unauth) return unauth;

  const { slug } = await context.params;
  const overrides = await loadCatalogOverrides();
  const isBuiltIn = PACKAGES.some((p) => p.slug === slug);
  const customIdx = overrides.customPackages.findIndex((p) => p.slug === slug);

  if (!isBuiltIn && customIdx === -1) {
    return NextResponse.json({ error: "Package not found." }, { status: 404 });
  }

  if (isBuiltIn) {
    if (!overrides.deletedPackageSlugs.includes(slug)) {
      overrides.deletedPackageSlugs.push(slug);
    }
  } else {
    overrides.customPackages.splice(customIdx, 1);
  }

  await saveCatalogOverrides(overrides);
  revalidateCatalogPaths([`/packages/${slug}`]);

  return NextResponse.json({ deleted: true, isBuiltIn });
}
