
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate Website Demo | KLYRO Digital Studio",
  description:
    "Explore a modern real estate website demo by KLYRO Digital Studio, featuring property listings, prices, locations and WhatsApp enquiry functionality.",
  keywords: [
    "real estate website design",
    "real estate website demo",
    "property website Nigeria",
    "real estate web design Nigeria",
    "KLYRO Digital Studio",
  ],
  openGraph: {
    title: "Real Estate Website Demo | KLYRO Digital Studio",
    description:
      "Discover a modern property listing website concept designed by KLYRO Digital Studio.",
    type: "website",
  },
};

export default function RealEstateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
