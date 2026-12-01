import type { Metadata } from "next";

export const SITE_URL = "https://tucanholidays.lk";
export const BRAND_NAME = "TuCan Holidays";
export const BRAND_TAGLINE = "Making Every Holiday Extraordinary.";

export const CONTACT_INFO = {
  colombo: {
    city: "Colombo",
    country: "Sri Lanka",
    address: "Level 4, 42 Galle Road, Colombo 03, Sri Lanka",
    phone: "+94 11 234 5678",
    whatsapp: "+94 77 234 5678",
    whatsappHref: "https://wa.me/94772345678",
    email: "colombo@tucanholidays.lk",
    hours: "Mon–Sat: 9:00 AM – 6:30 PM (IST)",
  },
  london: {
    city: "London",
    country: "United Kingdom",
    address: "18 Soho Square, West End, London W1D 3QL, UK",
    phone: "+44 20 7946 0821",
    email: "london@tucanholidays.co.uk",
    hours: "Mon–Fri: 9:00 AM – 6:00 PM (GMT)",
  },
};

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString("en-US")}`;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const canonical = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: BRAND_NAME,
      locale: "en_LK",
      type,
      images: [
        {
          url: `${SITE_URL}/images/tucan-logo.png`,
          width: 1024,
          height: 342,
          alt: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/images/tucan-logo.png`],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: BRAND_NAME,
    slogan: BRAND_TAGLINE,
    url: SITE_URL,
    logo: `${SITE_URL}/images/tucan-logo.png`,
    description:
      "Premier Sri Lanka outbound tour operator and global holiday specialist with dual Colombo and London desks. Transparent LKR packages, CMB departures, and full Sri Lankan passport visa assistance.",
    telephone: CONTACT_INFO.colombo.phone,
    email: CONTACT_INFO.colombo.email,
    priceRange: "LKR 185,000 - LKR 1,250,000",
    areaServed: ["LK", "GB"],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Level 4, 42 Galle Road",
        addressLocality: "Colombo 03",
        addressRegion: "Western Province",
        addressCountry: "LK",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "18 Soho Square",
        addressLocality: "London",
        postalCode: "W1D 3QL",
        addressCountry: "GB",
      },
    ],
    sameAs: [
      "https://www.instagram.com/tucanholidayslk",
      "https://www.facebook.com/tucanholidayslk",
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
