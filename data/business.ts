/**
 * Single source of truth for Ajay Enterprises business facts.
 * TODO: Please confirm FOUNDED_YEAR and service area list below.
 */

export const FOUNDED_YEAR = 2006; // TODO: Confirm actual founding year
export const YEARS_IN_BUSINESS = Math.max(
  1,
  new Date().getFullYear() - FOUNDED_YEAR
);

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ajay-enterprises-in.web.app";

export const BUSINESS = {
  name: "Ajay Enterprises",
  tagline: "Custom Metal & Glass Fabrication",
  foundedYear: FOUNDED_YEAR,
  yearsInBusiness: YEARS_IN_BUSINESS,
  // TODO: Confirm exact project count before re-adding any numeric project claim.
  projectCount: null as number | null,
  primaryPhone: {
    raw: "+919936921634",
    display: "+91 99369 21634",
    short: "99369 21634",
  },
  secondaryPhone: {
    raw: "+916386616267",
    display: "+91 63866 16267",
    short: "63866 16267",
  },
  whatsapp: {
    number: "916386616267",
    display: "+91 63866 16267",
  },
  email: "arunkumar0000p@gmail.com",
  address: {
    street: "Siktaur, Khorabar",
    city: "Gorakhpur",
    state: "Uttar Pradesh",
    stateShort: "UP",
    postalCode: "273010",
    country: "IN",
    full: "Ajay Enterprises, Siktaur, Khorabar, Gorakhpur, Uttar Pradesh 273010",
    short: "Siktaur, Khorabar, Gorakhpur, UP 273010",
  },
  geo: {
    lat: 26.7052941,
    lng: 83.4197232,
  },
  mapsUrl: "https://maps.app.goo.gl/TfvU4nmFBENG8Ln59",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Ajay+enterprises,+Siktaur,+Khorabar,+Gorakhpur,+273010&ll=26.7052941,83.4197232&z=17&output=embed",
  hours: {
    daysEn: "Mon – Sat",
    daysHi: "सोम – शनि",
    time: "9:00 AM – 7:00 PM",
    opens: "09:00",
    closes: "19:00",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
  },
  serviceAreas: [
    "Gorakhpur",
    "Kushinagar",
    "Deoria",
    "Maharajganj",
    "Siddharthnagar",
    "Basti",
    "Sant Kabir Nagar",
  ],
} as const;

export function whatsappLink(text: string): string {
  return `https://wa.me/${BUSINESS.whatsapp.number}?text=${encodeURIComponent(text)}`;
}
