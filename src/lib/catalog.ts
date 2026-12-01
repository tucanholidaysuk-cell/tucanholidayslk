import fs from "fs/promises";
import path from "path";
import { put } from "@vercel/blob";
import { unstable_noStore as noStore } from "next/cache";
import { DESTINATIONS, type DestinationHub } from "@/data/destinations";
import { PACKAGES, type PriceBracket, type TourPackage } from "@/data/packages";
import { isBlobConfigured, listBlobs } from "./blob";

const CATALOG_BLOB_PATHNAME = "cms/catalog.json";
const LOCAL_FALLBACK_PATH = path.join(process.cwd(), ".data", "cms-overrides.json");

export interface CatalogOverrides {
  updatedAt: string;
  destinationImages: Record<string, string>;
  packageOverrides: Record<string, Partial<TourPackage>>;
  customPackages: TourPackage[];
  deletedPackageSlugs: string[];
}

const EMPTY_OVERRIDES: CatalogOverrides = {
  updatedAt: "",
  destinationImages: {},
  packageOverrides: {},
  customPackages: [],
  deletedPackageSlugs: [],
};

export function computePriceBracket(priceLkr: number): PriceBracket {
  if (priceLkr < 200000) return "Below 200k";
  if (priceLkr <= 300000) return "200k–300k";
  if (priceLkr <= 400000) return "300k–400k";
  return "Above 400k";
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeOverrides(raw: unknown): CatalogOverrides {
  if (!raw || typeof raw !== "object") return { ...EMPTY_OVERRIDES };
  const obj = raw as Partial<CatalogOverrides>;
  return {
    updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : "",
    destinationImages:
      obj.destinationImages && typeof obj.destinationImages === "object"
        ? { ...obj.destinationImages }
        : {},
    packageOverrides:
      obj.packageOverrides && typeof obj.packageOverrides === "object"
        ? { ...obj.packageOverrides }
        : {},
    customPackages: Array.isArray(obj.customPackages) ? [...obj.customPackages] : [],
    deletedPackageSlugs: Array.isArray(obj.deletedPackageSlugs)
      ? [...obj.deletedPackageSlugs]
      : [],
  };
}

export async function loadCatalogOverrides(): Promise<CatalogOverrides> {
  noStore();

  if (isBlobConfigured()) {
    try {
      const result = await listBlobs(CATALOG_BLOB_PATHNAME, 10);
      const exact = result.blobs.find((b) => b.pathname === CATALOG_BLOB_PATHNAME);
      if (!exact) return { ...EMPTY_OVERRIDES };

      const cacheBust = new Date(exact.uploadedAt).getTime();
      const res = await fetch(`${exact.url}?v=${cacheBust}`, { cache: "no-store" });
      if (!res.ok) return { ...EMPTY_OVERRIDES };
      const parsed = await res.json();
      return normalizeOverrides(parsed);
    } catch {
      return { ...EMPTY_OVERRIDES };
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_FALLBACK_PATH, "utf8");
    return normalizeOverrides(JSON.parse(raw));
  } catch {
    return { ...EMPTY_OVERRIDES };
  }
}

export async function saveCatalogOverrides(next: CatalogOverrides): Promise<CatalogOverrides> {
  const payload: CatalogOverrides = {
    ...normalizeOverrides(next),
    updatedAt: new Date().toISOString(),
  };
  const body = JSON.stringify(payload, null, 2);

  if (isBlobConfigured()) {
    await put(CATALOG_BLOB_PATHNAME, body, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return payload;
  }

  await fs.mkdir(path.dirname(LOCAL_FALLBACK_PATH), { recursive: true });
  await fs.writeFile(LOCAL_FALLBACK_PATH, body, "utf8");
  return payload;
}

export function mergeDestinations(overrides: CatalogOverrides): DestinationHub[] {
  return DESTINATIONS.map((dest) => {
    const overrideImage = overrides.destinationImages[dest.slug];
    return {
      ...dest,
      imageUrl: overrideImage || dest.imageUrl,
    };
  });
}

export function mergePackages(overrides: CatalogOverrides): TourPackage[] {
  const deletedSet = new Set(overrides.deletedPackageSlugs);

  const builtIn = PACKAGES.filter((p) => !deletedSet.has(p.slug)).map((pkg) => {
    const patch = overrides.packageOverrides[pkg.slug];
    if (!patch) return pkg;
    const merged: TourPackage = {
      ...pkg,
      ...patch,
      slug: pkg.slug,
      fiveCs: patch.fiveCs ? { ...pkg.fiveCs, ...patch.fiveCs } : pkg.fiveCs,
    };
    if (patch.priceLkr !== undefined && !patch.priceBracket) {
      merged.priceBracket = computePriceBracket(merged.priceLkr);
    }
    return merged;
  });

  const custom = overrides.customPackages
    .filter((p) => !deletedSet.has(p.slug))
    .map((pkg) => ({
      ...pkg,
      priceBracket: pkg.priceBracket || computePriceBracket(pkg.priceLkr),
    }));

  return [...builtIn, ...custom];
}

export async function getCatalog(): Promise<{
  destinations: DestinationHub[];
  packages: TourPackage[];
  overrides: CatalogOverrides;
}> {
  const overrides = await loadCatalogOverrides();
  return {
    destinations: mergeDestinations(overrides),
    packages: mergePackages(overrides),
    overrides,
  };
}

export async function getDestinations(): Promise<DestinationHub[]> {
  const overrides = await loadCatalogOverrides();
  return mergeDestinations(overrides);
}

export async function getDestination(slug: string): Promise<DestinationHub | undefined> {
  const destinations = await getDestinations();
  return destinations.find((d) => d.slug === slug);
}

export async function getPackages(): Promise<TourPackage[]> {
  const overrides = await loadCatalogOverrides();
  return mergePackages(overrides);
}

export async function getPackage(slug: string): Promise<TourPackage | undefined> {
  const packages = await getPackages();
  return packages.find((p) => p.slug === slug);
}

export async function getPackagesForDestination(destinationSlug: string): Promise<TourPackage[]> {
  const packages = await getPackages();
  return packages.filter((p) => p.destinationSlug === destinationSlug);
}

export async function getPackagesForCollection(collectionSlug: string): Promise<TourPackage[]> {
  const packages = await getPackages();
  return packages.filter((p) => p.collectionSlugs.includes(collectionSlug));
}
