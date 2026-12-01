import Link from "next/link";
import { Plane, Clock, FileCheck2, ArrowRight } from "lucide-react";
import type { TourPackage } from "@/data/packages";
import { formatLkr } from "@/lib/seo";
import { DestinationArtwork } from "./DestinationArtwork";

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-tucan-border bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-tucan-amber hover:shadow-lg">
      <Link href={`/packages/${pkg.slug}`} className="relative block h-48 overflow-hidden">
        <DestinationArtwork
          theme={pkg.artwork}
          imageUrl={pkg.imageUrl}
          alt={pkg.title}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tucan-green-deep/85 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-tucan-amber px-3 py-1 text-[11px] font-extrabold tracking-wide text-tucan-green-deep shadow">
            {pkg.badge}
          </span>
          <span className="rounded-full bg-tucan-green-deep/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
            {pkg.duration}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <span className="text-xs font-semibold uppercase tracking-wider text-tucan-amber-bright">
            {pkg.destinationName}
          </span>
          <span className="rounded-lg bg-white/15 px-2 py-0.5 text-[11px] font-medium backdrop-blur-xs">
            From {pkg.departureAirport}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-tucan-green group-hover:text-tucan-amber-warm transition-colors">
          <Link href={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-tucan-muted">{pkg.tagline}</p>

        <div className="mt-4 space-y-1.5 border-t border-tucan-border/80 pt-3 text-xs text-tucan-muted">
          <div className="flex items-center gap-2">
            <Plane className="h-3.5 w-3.5 shrink-0 text-tucan-amber-warm" />
            <span>{pkg.flightDuration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-tucan-amber-warm" />
            <span className="truncate">{pkg.hotelCategory}</span>
          </div>
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-tucan-green" />
            <span className="font-medium text-tucan-green">{pkg.visaType}</span>
          </div>
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-tucan-border pt-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-tucan-muted">
              All-In Starting Price
            </p>
            <p className="font-display text-xl font-extrabold text-tucan-green">
              {formatLkr(pkg.priceLkr)}
            </p>
            <p className="text-[10px] text-tucan-muted">per person twin-sharing</p>
          </div>
          <Link
            href={`/packages/${pkg.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-tucan-green px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-tucan-amber hover:text-tucan-green-deep"
          >
            View Tour
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
