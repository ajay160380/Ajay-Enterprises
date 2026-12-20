import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import WhatsAppFAB from "./components/WhatsAppFAB";
import AiChat from "./components/AiChat";
import SmoothScroll from "./components/SmoothScroll";
import { ScrollProgress } from "./components/MotionPrimitives";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ajay Enterprises — Iron, Steel, Glass & Aluminium Dealer in Gorakhpur",
  description:
    "20+ years trusted dealer and custom fabricator of iron, steel, glass & aluminium in Gorakhpur, UP. Custom main gates, grills, aluminium windows, SS & glass railings, steel sheds. Serving Gorakhpur, Kushinagar & Deoria.",
  keywords: [
    "iron dealer Gorakhpur",
    "steel supplier Gorakhpur",
    "aluminium fabrication Gorakhpur",
    "glass work Gorakhpur",
    "iron gate manufacturer Gorakhpur",
    "steel grill fabricator Gorakhpur",
    "aluminium window frame Gorakhpur",
    "iron steel supplier Kushinagar",
    "aluminium glass work Deoria",
    "metal fabrication near me",
    "Ajay Enterprises Gorakhpur",
    "best iron shop in Gorakhpur",
    "top steel dealer Gorakhpur",
    "stainless steel railing Gorakhpur",
    "toughened glass partition Gorakhpur",
    "aluminium sliding window Gorakhpur",
    "iron safety door Gorakhpur",
    "iron shed contractor Gorakhpur",
    "glass railing for balcony Gorakhpur",
    "structural steel fabricator Gorakhpur",
    "best fabricator in Purvanchal",
    "Siktaur Khorabar iron shop",
  ],
  openGraph: {
    title: "Ajay Enterprises — Iron, Steel, Glass & Aluminium | Gorakhpur",
    description:
      "Trusted for 20+ years. Custom metalwork — gates, grills, window frames, railings & sheds. Serving Gorakhpur, Kushinagar & Deoria.",
    type: "website",
    locale: "en_IN",
    siteName: "Ajay Enterprises",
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
    name: "Ajay Enterprises",
    description:
      "Iron, steel, glass & aluminium dealer and custom fabricator in Gorakhpur. 20+ years of experience in gates, grills, window frames, railings, and structural work.",
    telephone: ["+919936921634", "+916386616267"],
    email: "arunkumar0000p@gmail.com",
    hasMap: "https://maps.app.goo.gl/TfvU4nmFBENG8Ln59",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Siktaur, Khorabar",
      addressLocality: "Gorakhpur",
      addressRegion: "Uttar Pradesh",
      postalCode: "273010",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "26.7052941",
      longitude: "83.4197232",
    },
    areaServed: [
      { "@type": "City", name: "Gorakhpur" },
      { "@type": "City", name: "Kushinagar" },
      { "@type": "City", name: "Deoria" },
      { "@type": "City", name: "Maharajganj" },
      { "@type": "City", name: "Basti" },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
    priceRange: "$$",
    image: "/images/hero-worker-grinding.jpg",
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
        <ScrollProgress />
        <SmoothScroll>
          {children}
          <WhatsAppFAB />
          <AiChat />
        </SmoothScroll>
      </body>
    </html>
  );
}
