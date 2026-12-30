
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://klyro-digital-studio.vercel.app"),

  title: {
    default:
      "Website Design & Digital Solutions in Nigeria | KLYRO Digital Studio",
    template: "%s | KLYRO Digital Studio",
  },

  description:
    "KLYRO Digital Studio provides professional website design, social media management and business automation services for businesses in Nigeria and beyond. Build smarter. Grow faster.",

  applicationName: "KLYRO Digital Studio",

  keywords: [
    "KLYRO Digital Studio",
    "Website Design Nigeria",
    "Website Development Nigeria",
    "Affordable Website Design Nigeria",
    "Business Website Design",
    "Professional Web Design Services",
    "Small Business Website Design",
    "Social Media Management Nigeria",
    "Business Automation Services",
    "Digital Solutions Nigeria",
  ],

  authors: [{ name: "KLYRO Digital Studio" }],
  creator: "KLYRO Digital Studio",
  publisher: "KLYRO Digital Studio",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Website Design & Digital Solutions in Nigeria | KLYRO Digital Studio",
    description:
      "Grow your business with professional websites, social media management and business automation from KLYRO Digital Studio.",
    url: "https://klyro-digital-studio.vercel.app/",
    siteName: "KLYRO Digital Studio",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/klyro-social-preview.png",
        width: 1200,
        height: 630,
        alt: "KLYRO Digital Studio - Build smarter. Grow faster.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Website Design & Digital Solutions in Nigeria | KLYRO Digital Studio",
    description:
      "Professional website design, social media management and business automation for growing businesses.",
    images: ["/klyro-social-preview.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
