"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Plus,
  Search,
  Upload,
  Pencil,
  Trash2,
  RotateCcw,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Package,
  Copy,
  Check,
  Loader2,
  Database,
  RefreshCw,
} from "lucide-react";
import type { DestinationHub } from "@/data/destinations";
import type { TourPackage } from "@/data/packages";
import { formatLkr } from "@/lib/seo";
import { DestinationArtwork } from "@/components/DestinationArtwork";
import { DealEditorModal, type BlobMediaItem } from "./DealEditorModal";

export interface CatalogResponse {
  destinations: DestinationHub[];
  packages: TourPackage[];
  collections: { slug: string; title: string }[];
  builtInSlugs: string[];
  customizedSlugs: string[];
  customSlugs: string[];
  deletedBuiltInPackages: TourPackage[];
  blobConfigured: boolean;
  updatedAt: string;
}

export function AdminDashboard({
  initialAuthenticated,
  adminConfigured,
  initialCatalog = null,
  initialBlobs = [],
}: {
  initialAuthenticated: boolean;
  adminConfigured: boolean;
  initialCatalog?: CatalogResponse | null;
  initialBlobs?: BlobMediaItem[];
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<"deals" | "destinations" | "media">("deals");
  const [catalog, setCatalog] = useState<CatalogResponse | null>(initialCatalog);
  const [blobs, setBlobs] = useState<BlobMediaItem[]>(initialBlobs);
  const [loading, setLoading] = useState(false);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [destFilter, setDestFilter] = useState("all");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const [editorState, setEditorState] = useState<{
    mode: "create" | "edit";
    pkg: TourPackage | null;
  } | null>(null);
  const [destPickerSlug, setDestPickerSlug] = useState<string | null>(null);

  const fetchCatalogAndBlobs = useCallback(async () => {
    const [catRes, blobRes] = await Promise.all([
      fetch("/api/admin/catalog", { cache: "no-store" }),
      fetch("/api/admin/blobs", { cache: "no-store" }),
    ]);
    if (catRes.status === 401) {
      setAuthenticated(false);
      return;
    }
    if (!catRes.ok) {
      throw new Error("Failed to load catalog.");
    }
    const catData: CatalogResponse = await catRes.json();
    setCatalog(catData);

    if (blobRes.ok) {
      const blobData = await blobRes.json();
      setBlobs(blobData.blobs || []);
    }
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      await fetchCatalogAndBlobs();
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Failed to load admin data.",
      });
    } finally {
      setLoading(false);
    }
  }, [fetchCatalogAndBlobs]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Sign-in failed.");
      }
      setPassword("");
      setAuthenticated(true);
      await loadAll();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setCatalog(null);
  }

  async function uploadFile(
    file: File,
    folder: "packages" | "destinations" | "general"
  ): Promise<string> {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);

    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Upload failed.");
    }
    return data.url as string;
  }

  async function updateDestinationImage(slug: string, imageUrl: string | null) {
    setBusyKey(`dest:${slug}`);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/destinations/${encodeURIComponent(slug)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update destination.");
      setNotice({
        tone: "ok",
        text: imageUrl
          ? "Destination image saved and published."
          : "Destination reset to default artwork.",
      });
      setDestPickerSlug(null);
      await loadAll();
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Update failed.",
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleQuickPackageImageUpload(slug: string, file: File) {
    setBusyKey(`pkg-img:${slug}`);
    setNotice(null);
    try {
      const url = await uploadFile(file, "packages");
      const res = await fetch(`/api/admin/packages/${encodeURIComponent(slug)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: url }),
      });
      if (!res.ok) throw new Error("Failed to attach uploaded image.");
      setNotice({ tone: "ok", text: "Deal image uploaded to Blob and published." });
      await loadAll();
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Upload failed.",
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleQuickDestinationUpload(slug: string, file: File) {
    setBusyKey(`dest:${slug}`);
    setNotice(null);
    try {
      const url = await uploadFile(file, "destinations");
      await updateDestinationImage(slug, url);
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Upload failed.",
      });
      setBusyKey(null);
    }
  }

  async function handleResetBuiltInPackage(slug: string) {
    setBusyKey(`pkg:${slug}`);
    try {
      const res = await fetch(`/api/admin/packages/${encodeURIComponent(slug)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true }),
      });
      if (!res.ok) throw new Error("Failed to reset deal.");
      setNotice({ tone: "ok", text: "Deal restored to default values." });
      await loadAll();
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Reset failed.",
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleRestoreBuiltInPackage(slug: string) {
    setBusyKey(`pkg:${slug}`);
    try {
      const res = await fetch(`/api/admin/packages/${encodeURIComponent(slug)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restore: true }),
      });
      if (!res.ok) throw new Error("Failed to restore deal.");
      setNotice({ tone: "ok", text: "Deal restored to live catalog." });
      await loadAll();
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Restore failed.",
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleDeletePackage(pkg: TourPackage, isCustom: boolean) {
    const label = isCustom ? `permanently delete "${pkg.shortTitle}"` : `hide "${pkg.shortTitle}"`;
    if (!window.confirm(`Are you sure you want to ${label}?`)) return;
    setBusyKey(`pkg:${pkg.slug}`);
    try {
      const res = await fetch(`/api/admin/packages/${encodeURIComponent(pkg.slug)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to remove deal.");
      setNotice({
        tone: "ok",
        text: isCustom ? "Custom deal deleted." : "Built-in deal hidden (can be restored below).",
      });
      await loadAll();
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Delete failed.",
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleMediaUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusyKey("media-upload");
    setNotice(null);
    try {
      await uploadFile(file, "general");
      setNotice({ tone: "ok", text: "Image uploaded to Vercel Blob library." });
      await loadAll();
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Upload failed.",
      });
    } finally {
      setBusyKey(null);
      e.target.value = "";
    }
  }

  async function handleDeleteBlob(url: string) {
    if (!window.confirm("Delete this image from Vercel Blob storage?")) return;
    setBusyKey(`blob:${url}`);
    try {
      const res = await fetch("/api/admin/blobs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      if (!res.ok) throw new Error("Failed to delete image.");
      setNotice({ tone: "ok", text: "Blob image deleted." });
      await loadAll();
    } catch (err) {
      setNotice({
        tone: "err",
        text: err instanceof Error ? err.message : "Delete failed.",
      });
    } finally {
      setBusyKey(null);
    }
  }

  function copyUrl(url: string) {
    void navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 1800);
  }

  if (!authenticated) {
    return (
      <div className="bg-tropical-grid flex min-h-[70vh] items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-tucan-border bg-white p-8 shadow-xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-tucan-green text-tucan-amber-bright">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-center font-display text-2xl font-extrabold text-tucan-green">
            TuCan Holidays Admin
          </h1>
          <p className="mt-1 text-center text-xs text-tucan-muted">
            Manage deal pricing, create new packages, and upload destination imagery to Vercel Blob.
          </p>

          {!adminConfigured && (
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
              <strong>Setup needed:</strong> Add <code>ADMIN_PASSWORD</code> in your Vercel Project
              Environment Variables (and local <code>.env.local</code>) to enable sign-in.
            </div>
          )}

          {authError && (
            <div className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs font-semibold text-red-800">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-tucan-green">Admin Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="mt-1.5 w-full rounded-xl border border-tucan-border px-3.5 py-2.5 text-sm outline-none focus:border-tucan-green"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn || !adminConfigured}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-tucan-green py-3 text-xs font-extrabold text-white hover:bg-tucan-green-soft disabled:opacity-60"
            >
              {loggingIn && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In to Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredPackages = (catalog?.packages || []).filter((pkg) => {
    const matchesDest = destFilter === "all" || pkg.destinationSlug === destFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQ =
      !q ||
      pkg.title.toLowerCase().includes(q) ||
      pkg.destinationName.toLowerCase().includes(q) ||
      pkg.slug.toLowerCase().includes(q);
    return matchesDest && matchesQ;
  });

  const customizedSet = new Set(catalog?.customizedSlugs || []);
  const customSet = new Set(catalog?.customSlugs || []);

  return (
    <div className="min-h-screen bg-tucan-ivory pb-16">
      {/* Admin Top Header */}
      <section className="bg-hero-pattern py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-tucan-amber px-3 py-1 text-[11px] font-extrabold text-tucan-green-deep">
                CMS Admin
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold">
                <Database className="h-3 w-3 text-tucan-amber-bright" />
                {catalog?.blobConfigured ? "Vercel Blob Connected" : "Local Fallback Mode"}
              </span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Deals, Destinations &amp; Blob Media Manager
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadAll()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold hover:bg-white/20"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold hover:bg-white/20"
            >
              View Live Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-tucan-amber px-3.5 py-2 text-xs font-extrabold text-tucan-green-deep hover:bg-tucan-amber-bright"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-6 lg:px-8">
        {/* Notice Banner */}
        {notice && (
          <div
            className={`mb-5 flex items-center justify-between rounded-2xl border px-4 py-3 text-xs font-semibold ${
              notice.tone === "ok"
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : "border-red-300 bg-red-50 text-red-800"
            }`}
          >
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-current/70 hover:text-current"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-tucan-border pb-4">
          <div className="flex flex-wrap gap-2">
            {[
              {
                id: "deals",
                label: `Deals & Packages (${catalog?.packages.length ?? 0})`,
                icon: Package,
              },
              {
                id: "destinations",
                label: `Destination Pages (${catalog?.destinations.length ?? 0})`,
                icon: MapPin,
              },
              {
                id: "media",
                label: `Blob Media Library (${blobs.length})`,
                icon: ImageIcon,
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id as typeof tab)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition-all ${
                    active
                      ? "bg-tucan-green text-tucan-amber-bright shadow-sm"
                      : "border border-tucan-border bg-white text-tucan-green hover:border-tucan-amber"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {tab === "deals" && catalog && (
            <button
              type="button"
              onClick={() => setEditorState({ mode: "create", pkg: null })}
              className="inline-flex items-center gap-2 rounded-xl bg-tucan-amber px-4 py-2.5 text-xs font-extrabold text-tucan-green-deep shadow hover:bg-tucan-amber-bright"
            >
              <Plus className="h-4 w-4" />
              Create New Deal
            </button>
          )}
        </div>

        {/* Tab 1: Deals & Packages */}
        {tab === "deals" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tucan-muted" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search deals by title, destination, or slug..."
                  className="w-full rounded-xl border border-tucan-border bg-white py-2.5 pl-9 pr-4 text-xs outline-none focus:border-tucan-green"
                />
              </div>
              <select
                value={destFilter}
                onChange={(e) => setDestFilter(e.target.value)}
                className="rounded-xl border border-tucan-border bg-white px-3.5 py-2.5 text-xs font-semibold text-tucan-green outline-none focus:border-tucan-green"
              >
                <option value="all">All Destinations</option>
                {(catalog?.destinations || []).map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.shortName}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredPackages.map((pkg) => {
                const isCustom = customSet.has(pkg.slug);
                const isEdited = customizedSet.has(pkg.slug);
                const imgBusy = busyKey === `pkg-img:${pkg.slug}`;
                const rowBusy = busyKey === `pkg:${pkg.slug}`;

                return (
                  <div
                    key={pkg.slug}
                    className="flex flex-col overflow-hidden rounded-2xl border border-tucan-border bg-white shadow-xs"
                  >
                    <div className="relative h-40">
                      <DestinationArtwork
                        theme={pkg.artwork}
                        imageUrl={pkg.imageUrl}
                        alt={pkg.title}
                        className="h-full w-full"
                      />
                      <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-tucan-amber px-2.5 py-0.5 text-[10px] font-extrabold text-tucan-green-deep">
                          {pkg.badge}
                        </span>
                        {isCustom ? (
                          <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                            Custom Deal
                          </span>
                        ) : isEdited ? (
                          <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                            Edited
                          </span>
                        ) : null}
                      </div>
                      <label className="absolute right-2.5 bottom-2.5 inline-flex cursor-pointer items-center gap-1 rounded-xl bg-tucan-green-deep/90 px-2.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs hover:bg-tucan-green">
                        {imgBusy ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Upload className="h-3 w-3 text-tucan-amber-bright" />
                        )}
                        {imgBusy ? "Uploading..." : "Change Image"}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={imgBusy}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void handleQuickPackageImageUpload(pkg.slug, f);
                            e.target.value = "";
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-tucan-amber-warm">
                        {pkg.destinationName} • {pkg.duration}
                      </p>
                      <h3 className="mt-1 font-display text-base font-extrabold text-tucan-green line-clamp-2">
                        {pkg.title}
                      </h3>
                      <p className="mt-1 text-sm font-extrabold text-tucan-green">
                        {formatLkr(pkg.priceLkr)}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-tucan-border pt-3">
                        <button
                          type="button"
                          onClick={() => setEditorState({ mode: "edit", pkg })}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-tucan-green px-3 py-2 text-xs font-bold text-white hover:bg-tucan-green-soft"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit Deal
                        </button>
                        {!isCustom && isEdited && (
                          <button
                            type="button"
                            disabled={rowBusy}
                            onClick={() => void handleResetBuiltInPackage(pkg.slug)}
                            title="Reset to built-in default"
                            className="rounded-xl border border-tucan-border p-2 text-tucan-muted hover:text-tucan-green"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={rowBusy}
                          onClick={() => void handleDeletePackage(pkg, isCustom)}
                          title={isCustom ? "Delete deal" : "Hide deal"}
                          className="rounded-xl border border-tucan-border p-2 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <Link
                          href={`/packages/${pkg.slug}`}
                          target="_blank"
                          title="View live deal page"
                          className="rounded-xl border border-tucan-border p-2 text-tucan-green hover:bg-tucan-ivory"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {catalog && catalog.deletedBuiltInPackages.length > 0 && (
              <div className="rounded-2xl border border-tucan-border bg-white p-5">
                <h3 className="font-display text-sm font-extrabold text-tucan-green">
                  Hidden Built-in Deals ({catalog.deletedBuiltInPackages.length})
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {catalog.deletedBuiltInPackages.map((pkg) => (
                    <button
                      key={pkg.slug}
                      type="button"
                      onClick={() => void handleRestoreBuiltInPackage(pkg.slug)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-tucan-border bg-tucan-ivory px-3 py-2 text-xs font-bold text-tucan-green hover:border-tucan-amber"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Restore {pkg.shortTitle}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Destination Pages */}
        {tab === "destinations" && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {(catalog?.destinations || []).map((dest) => {
              const busy = busyKey === `dest:${dest.slug}`;
              const picking = destPickerSlug === dest.slug;
              return (
                <div
                  key={dest.slug}
                  className="overflow-hidden rounded-2xl border border-tucan-border bg-white shadow-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="relative h-44 sm:col-span-5 sm:h-auto">
                      <DestinationArtwork
                        theme={dest.artwork}
                        imageUrl={dest.imageUrl}
                        alt={dest.name}
                        className="h-full w-full"
                        showLabel
                      />
                    </div>
                    <div className="flex flex-col justify-between p-4 sm:col-span-7">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-tucan-amber-warm">
                          {dest.tier}
                        </span>
                        <h3 className="mt-0.5 font-display text-lg font-extrabold text-tucan-green">
                          {dest.shortName}
                        </h3>
                        <p className="text-xs text-tucan-muted">{dest.countryLabel}</p>
                        <p className="mt-1 text-xs font-bold text-tucan-green">
                          Starting {formatLkr(dest.startingPriceLkr)}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-tucan-green px-3 py-2 text-xs font-bold text-white hover:bg-tucan-green-soft">
                          {busy ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          {busy ? "Saving..." : "Upload Image"}
                          <input
                            type="file"
                            accept="image/*"
                            disabled={busy}
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) void handleQuickDestinationUpload(dest.slug, f);
                              e.target.value = "";
                            }}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setDestPickerSlug(picking ? null : dest.slug)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-tucan-border px-3 py-2 text-xs font-bold text-tucan-green hover:border-tucan-amber"
                        >
                          <ImageIcon className="h-3.5 w-3.5" />
                          Blob Library
                        </button>
                        {dest.imageUrl && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => void updateDestinationImage(dest.slug, null)}
                            className="inline-flex items-center gap-1 rounded-xl border border-tucan-border px-2.5 py-2 text-xs font-bold text-tucan-muted hover:text-red-700"
                            title="Reset to default artwork"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <Link
                          href={`/destinations/${dest.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 rounded-xl border border-tucan-border px-2.5 py-2 text-xs font-bold text-tucan-green hover:bg-tucan-ivory"
                          title="View live destination page"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {picking && (
                    <div className="border-t border-tucan-border bg-tucan-ivory-card p-3">
                      {blobs.length === 0 ? (
                        <p className="text-xs text-tucan-muted">
                          No images uploaded to Blob yet. Use &ldquo;Upload Image&rdquo; above.
                        </p>
                      ) : (
                        <div className="grid max-h-40 grid-cols-5 gap-2 overflow-y-auto">
                          {blobs.map((b) => (
                            <button
                              key={b.url}
                              type="button"
                              onClick={() => void updateDestinationImage(dest.slug, b.url)}
                              className="h-16 overflow-hidden rounded-lg border border-tucan-border hover:border-tucan-amber"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={b.url}
                                alt={b.pathname}
                                className="h-full w-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 3: Blob Media Library */}
        {tab === "media" && (
          <div className="space-y-5">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-tucan-green/40 bg-white p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-base font-extrabold text-tucan-green">
                  Upload New Image to Vercel Blob
                </h2>
                <p className="mt-0.5 text-xs text-tucan-muted">
                  Supports JPG, PNG, WebP, AVIF, and GIF up to 5 MB. Stored in{" "}
                  <code>store_xBAI0pAEcFGdI6Fn</code>.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-tucan-green px-4 py-2.5 text-xs font-extrabold text-white hover:bg-tucan-green-soft">
                {busyKey === "media-upload" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4 text-tucan-amber-bright" />
                )}
                {busyKey === "media-upload" ? "Uploading..." : "Upload Image"}
                <input
                  type="file"
                  accept="image/*"
                  disabled={busyKey === "media-upload"}
                  onChange={handleMediaUpload}
                  className="hidden"
                />
              </label>
            </div>

            {blobs.length === 0 ? (
              <div className="rounded-2xl border border-tucan-border bg-white p-10 text-center text-xs text-tucan-muted">
                No media images uploaded yet. Upload images here or directly on any Deal or
                Destination card.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {blobs.map((b) => (
                  <div
                    key={b.url}
                    className="overflow-hidden rounded-2xl border border-tucan-border bg-white shadow-xs"
                  >
                    <div className="h-36 bg-tucan-ivory">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={b.url}
                        alt={b.pathname}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <p className="truncate text-xs font-bold text-tucan-green">{b.pathname}</p>
                      <p className="text-[11px] text-tucan-muted">
                        {(b.size / 1024).toFixed(1)} KB
                      </p>
                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => copyUrl(b.url)}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-tucan-border px-2.5 py-1.5 text-[11px] font-bold text-tucan-green hover:bg-tucan-ivory"
                        >
                          {copiedUrl === b.url ? (
                            <Check className="h-3 w-3 text-emerald-700" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                          {copiedUrl === b.url ? "Copied" : "Copy URL"}
                        </button>
                        <button
                          type="button"
                          disabled={busyKey === `blob:${b.url}`}
                          onClick={() => void handleDeleteBlob(b.url)}
                          className="rounded-lg border border-tucan-border p-1.5 text-red-700 hover:bg-red-50"
                          title="Delete from Blob"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {editorState && catalog && (
        <DealEditorModal
          mode={editorState.mode}
          initialPackage={editorState.pkg}
          destinations={catalog.destinations}
          collections={catalog.collections}
          blobs={blobs}
          onClose={() => setEditorState(null)}
          onSaved={loadAll}
          onUploadFile={(file, folder) => uploadFile(file, folder)}
        />
      )}
    </div>
  );
}
