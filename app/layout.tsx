import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import WhatsAppFAB from "./components/WhatsAppFAB";
import AiChat from "./components/AiChat";
import SmoothScroll from "./components/SmoothScroll";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ajay Enterprises — Iron, Steel, Glass & Aluminium Dealer in Gorakhpur",
  description:
    "30+ years trusted dealer and fabricator of iron, steel, glass & aluminium in Gorakhpur, UP. Custom gates, grills, window frames, railings. Serving Gorakhpur, Kushinagar, Deoria and nearby areas.",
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
    "custom steel fabrication UP",
    "iron shed contractor Gorakhpur",
    "glass railing for balcony Gorakhpur",
    "ss railing price Gorakhpur",
    "aluminium door manufacturer Kushinagar",
    "steel gate design Deoria",
    "iron grill price per kg Gorakhpur",
    "window glass shop near me",
    "structural steel fabricator Gorakhpur",
    "iron and steel traders in Gorakhpur",
    "aluminium composite panel work Gorakhpur",
    "frameless glass door Gorakhpur",
    "iron staircase fabrication Gorakhpur",
    "steel pipes and tubes dealer Gorakhpur",
    "metal works Gorakhpur",
    "welding shop near me",
    "iron window grill design Gorakhpur",
    "glass supplier Gorakhpur",
    "toughened glass dealer Gorakhpur",
    "aluminium section dealer Gorakhpur",
    "steel railing fabricator Kushinagar",
    "iron gate manufacturer Deoria",
    "best fabricator in Purvanchal",
    "commercial steel structures Gorakhpur",
    "industrial iron fabrication Gorakhpur",
    "residential gates and grills Gorakhpur",
    "iron pipe dealer Gorakhpur",
    "steel angle and channel supplier Gorakhpur",
    "glass hardware dealer Gorakhpur"
  ],
  openGraph: {
    title: "Ajay Enterprises — Iron, Steel, Glass & Aluminium | Gorakhpur",
    description:
      "Trusted for 30+ years. Custom metalwork — gates, grills, window frames, railings. Serving Gorakhpur, Kushinagar & Deoria.",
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
      "Iron, steel, glass & aluminium dealer and custom fabricator in Gorakhpur. 30+ years of experience in gates, grills, window frames, railings, and structural work.",
    telephone: ["+919936921634", "+916386616267"],
    email: "arunkumar0000p@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gorakhpur",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "26.7606",
      longitude: "83.3732",
    },
    areaServed: [
      { "@type": "City", name: "Gorakhpur" },
      { "@type": "City", name: "Kushinagar" },
      { "@type": "City", name: "Deoria" },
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
    image: "/images/hero.jpg",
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
        <SmoothScroll>
          {children}
          <WhatsAppFAB />
          <AiChat />
        </SmoothScroll>
      </body>
    </html>
  );
}
