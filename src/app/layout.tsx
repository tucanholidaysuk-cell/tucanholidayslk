import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { BRAND_NAME, BRAND_TAGLINE, SITE_URL, organizationJsonLd } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} Sri Lanka | Outbound Tour Packages from Colombo (CMB) & London`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Book outbound tour packages from Sri Lanka with TuCan Holidays. Colombo & London dual-office expertise, all-inclusive LKR prices, CMB direct flights, and full Sri Lankan passport visa assistance.",
  keywords: [
    "outbound tour packages from Sri Lanka",
    "international holiday packages from Sri Lanka",
    "best outbound travel agency in Colombo",
    "Thailand tour packages from Sri Lanka",
    "Malaysia tour packages from Sri Lanka",
    "Dubai tour packages from Sri Lanka with visa",
    "Maldives honeymoon packages from Sri Lanka",
  ],
  openGraph: {
    title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
    description:
      "Premier Sri Lanka outbound holiday operator with Colombo & London offices. Explore Thailand, Malaysia, Singapore, Dubai, Maldives, Bali, Vietnam & Europe.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/tucan-logo.png`,
        width: 1024,
        height: 342,
        alt: BRAND_NAME,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-tucan-ink">
        <JsonLd data={organizationJsonLd()} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
