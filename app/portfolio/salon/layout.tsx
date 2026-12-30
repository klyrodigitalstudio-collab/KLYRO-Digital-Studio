
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Salon Website Design Demo in Nigeria | KLYRO Digital Studio",

  description:
    "Explore a stylish salon website design concept by KLYRO Digital Studio. Discover hair styling, nail care, beauty services and appointment enquiry features for beauty businesses in Nigeria.",

  keywords: [
    "Salon Website Design Nigeria",
    "Beauty Salon Website Design",
    "Salon Website Development",
    "Salon Website Demo",
    "Hair Salon Website Design",
    "Beauty Business Website",
    "Nail Salon Website Design",
    "Salon Appointment Website",
    "KLYRO Digital Studio",
  ],

  alternates: {
    canonical: "/portfolio/salon",
  },

  openGraph: {
    title:
      "Salon Website Design Demo in Nigeria | KLYRO Digital Studio",
    description:
      "Discover a modern salon website concept featuring beauty services and appointment enquiry functionality.",
    url: "https://klyro-digital-studio.vercel.app/portfolio/salon",
    siteName: "KLYRO Digital Studio",
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Salon Website Design Demo | KLYRO Digital Studio",
    description:
      "Explore a stylish beauty salon website concept created by KLYRO Digital Studio.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function SalonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
