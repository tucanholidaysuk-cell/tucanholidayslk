import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-tucan-green text-tucan-amber-bright">
        <Compass className="h-8 w-8" />
      </div>
      <h1 className="mt-5 font-display text-3xl font-extrabold text-tucan-green">
        Destination Page Not Found
      </h1>
      <p className="mt-2 text-sm text-tucan-muted">
        The holiday route you&apos;re looking for may have moved. Explore our Colombo outbound tours or ask our team to craft a custom LKR itinerary.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-tucan-green px-5 py-3 text-xs font-extrabold text-white hover:bg-tucan-green-soft"
        >
          Back to Homepage
        </Link>
        <Link
          href="/outbound-tours-from-sri-lanka"
          className="rounded-xl bg-tucan-amber px-5 py-3 text-xs font-extrabold text-tucan-green-deep hover:bg-tucan-amber-bright"
        >
          Browse All Tours
        </Link>
      </div>
    </section>
  );
}
