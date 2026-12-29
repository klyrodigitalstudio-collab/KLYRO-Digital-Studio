
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salon Website Demo | KLYRO Digital Studio",
  description:
    "Explore a modern salon website demo designed by KLYRO Digital Studio, featuring hair styling, nail care, beauty services and appointment enquiries.",
  keywords: [
    "salon website design",
    "salon website demo",
    "beauty salon website Nigeria",
    "hair salon web design",
    "KLYRO Digital Studio",
  ],
  openGraph: {
    title: "Salon Website Demo | KLYRO Digital Studio",
    description:
      "Discover a stylish salon website concept designed by KLYRO Digital Studio.",
    type: "website",
  },
};

export default function SalonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
