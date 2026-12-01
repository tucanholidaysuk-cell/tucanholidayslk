# TuCan Holidays Sri Lanka (`tucanholidayslk`)

SEO-optimized Next.js (App Router, TypeScript, Tailwind CSS v4) website for **TuCan Holidays** — *Making Every Holiday Extraordinary.*

Built around dual **Colombo (CMB)** and **London** outbound travel operations with transparent LKR pricing, **The 5 Cs** framework, expandable day-by-day itineraries, Sri Lankan passport visa assistance, and full JSON-LD structured data (`TravelAgency`, `TouristTrip`, `FAQPage`, `BreadcrumbList`, `Article`).

## Key Routes

- `/` — Homepage with Colombo & London positioning, Trust Bar, LKR Package Explorer, The 5 Cs, 4 Destination Tiers, Seasonal Peaks & Guides
- `/outbound-tours-from-sri-lanka` — Main Outbound Pillar Hub with LKR filters & CMB flight/visa matrix
- `/destinations/[slug]` — 10 Destination Hubs (Thailand, Malaysia, Singapore, Dubai & UAE, Maldives, Vietnam, Bali, India, Azerbaijan & Turkey, Europe & UK)
- `/packages/[slug]` — 9 Package Landing Pages with `TouristTrip` + `FAQPage` JSON-LD, expandable itineraries & Inclusions/Exclusions
- `/collections/[slug]` — 6 Travel Style Collections including 2026/2027 Fixed-Departure Group Tours Calendar
- `/visa-assistance-sri-lanka` — Interactive Sri Lankan Passport Visa Explorer
- `/tailor-made-quote` — Interactive LKR Trip Builder with live estimate & WhatsApp brief export
- `/guides/[slug]` — 5 SEO Travel & Visa Resource Guides with comparison tables
- `/about-us` & `/contact-colombo` — Colombo & London desk details and consultation form
- `/sitemap.xml` & `/robots.txt` — Dynamic XML sitemap & crawl directives

## Local Development

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run build
npm run lint
```
