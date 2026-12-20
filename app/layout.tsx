import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import WhatsAppFAB from "./components/WhatsAppFAB";
import AiChatLoader from "./components/AiChatLoader";
import SmoothScroll from "./components/SmoothScroll";
import { ScrollProgress } from "./components/MotionPrimitives";
import { LanguageProvider } from "./components/LanguageContext";
import { BUSINESS, SITE_URL } from "@/data/business";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${BUSINESS.name} — Custom Metal & Glass Fabrication in Gorakhpur`,
  description:
    "Custom fabrication workshop in Siktaur, Khorabar, Gorakhpur for iron main gates, grills, aluminium windows, SS & toughened glass railings, and steel sheds.",
  keywords: [
    "custom fabrication Gorakhpur",
    "iron gate manufacturer Gorakhpur",
    "iron grill fabricator Gorakhpur",
    "aluminium window fabrication Gorakhpur",
    "stainless steel railing Gorakhpur",
    "toughened glass railing Gorakhpur",
    "structural steel shed fabrication Gorakhpur",
    "metal fabrication workshop Gorakhpur",
    "Ajay Enterprises Gorakhpur",
    "custom gates Kushinagar",
    "fabrication workshop Deoria",
    "Siktaur Khorabar fabrication",
  ],
  openGraph: {
    title: `${BUSINESS.name} — Custom Metal & Glass Fabrication | Gorakhpur`,
    description:
      "Custom gates, grills, aluminium windows, SS & glass railings, and steel sheds fabricated & installed in Gorakhpur, Kushinagar & Deoria.",
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS.name,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${BUSINESS.name} — Custom Metal & Glass Fabrication Workshop in Gorakhpur`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} — Custom Fabrication in Gorakhpur`,
    description:
      "Custom iron gates, grills, aluminium windows, SS & glass railings, and steel sheds in Gorakhpur.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "zxn8-dEedt_pfB_gPzh5D0-dzEqF0A23irvi_d-AYPY",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    description:
      "Custom fabrication and installation workshop in Gorakhpur specializing in iron main gates, grills, aluminium windows, SS & glass railings, and structural steel sheds.",
    url: SITE_URL,
    telephone: [BUSINESS.primaryPhone.raw, BUSINESS.secondaryPhone.raw],
    email: BUSINESS.email,
    hasMap: BUSINESS.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    areaServed: BUSINESS.serviceAreas.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...BUSINESS.hours.dayOfWeek],
      opens: BUSINESS.hours.opens,
      closes: BUSINESS.hours.closes,
    },
    image: `${SITE_URL}/images/hero-worker-grinding.webp`,
  };

  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <LanguageProvider>
          <ScrollProgress />
          <SmoothScroll>
            {children}
            <WhatsAppFAB />
            <AiChatLoader />
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
