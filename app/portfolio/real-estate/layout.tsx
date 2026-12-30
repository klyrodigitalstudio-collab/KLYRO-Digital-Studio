
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Real Estate Website Design Demo in Nigeria | KLYRO Digital Studio",

  description:
    "Explore a modern real estate website design concept by KLYRO Digital Studio. Discover property listings, prices, locations, property search filters and WhatsApp enquiry features for real estate businesses in Nigeria.",

  keywords: [
    "Real Estate Website Design Nigeria",
    "Property Website Design Nigeria",
    "Real Estate Website Development",
    "Real Estate Website Demo",
    "Property Listing Website",
    "Real Estate Web Design",
    "Website Design for Real Estate Companies",
    "Property Search Website",
    "KLYRO Digital Studio",
  ],

  alternates: {
    canonical: "/portfolio/real-estate",
  },

  openGraph: {
    title:
      "Real Estate Website Design Demo in Nigeria | KLYRO Digital Studio",
    description:
      "See a modern real estate website concept featuring property listings, search filters, pricing and WhatsApp enquiries.",
    url: "https://klyro-digital-studio.vercel.app/portfolio/real-estate",
    siteName: "KLYRO Digital Studio",
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Real Estate Website Design Demo | KLYRO Digital Studio",
    description:
      "Explore a modern property listing website concept created by KLYRO Digital Studio.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RealEstateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
