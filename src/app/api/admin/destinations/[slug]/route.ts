import { NextResponse } from "next/server";
import { DESTINATIONS } from "@/data/destinations";
import { requireAdminResponse } from "@/lib/admin-auth";
import { loadCatalogOverrides, mergeDestinations, saveCatalogOverrides } from "@/lib/catalog";
import { revalidateCatalogPaths } from "@/lib/revalidate";

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const unauth = await requireAdminResponse();
  if (unauth) return unauth;

  const { slug } = await context.params;
  const exists = DESTINATIONS.some((d) => d.slug === slug);
  if (!exists) {
    return NextResponse.json({ error: "Destination not found." }, { status: 404 });
  }

  let body: { imageUrl?: string | null };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const overrides = await loadCatalogOverrides();
  const imageUrl = typeof body.imageUrl === "string" ? body.imageUrl.trim() : "";

  if (imageUrl) {
    overrides.destinationImages[slug] = imageUrl;
  } else {
    delete overrides.destinationImages[slug];
  }

  const saved = await saveCatalogOverrides(overrides);
  revalidateCatalogPaths([`/destinations/${slug}`]);

  const destination = mergeDestinations(saved).find((d) => d.slug === slug);
  return NextResponse.json({ destination, updatedAt: saved.updatedAt });
}
