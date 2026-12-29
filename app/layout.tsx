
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
    default: "KLYRO Digital Studio | Build Smarter. Grow Faster.",
    template: "%s | KLYRO Digital Studio",
  },

  description:
    "KLYRO Digital Studio helps businesses grow online through professional website design, social media management and business automation.",

  applicationName: "KLYRO Digital Studio",

  keywords: [
    "KLYRO Digital Studio",
    "Website Design Nigeria",
    "Business Website Design",
    "Social Media Management",
    "Business Automation",
    "Digital Solutions Nigeria",
    "Website Designer",
  ],

  authors: [{ name: "KLYRO Digital Studio" }],
  creator: "KLYRO Digital Studio",
  publisher: "KLYRO Digital Studio",
   
openGraph: {
  title: "KLYRO Digital Studio | Build Smarter. Grow Faster.",
  description:
    "Professional websites, social media management and smart digital solutions to help your business grow.",
  url: "https://klyro-digital-studio.vercel.app",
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
  title: "KLYRO Digital Studio | Build Smarter. Grow Faster.",
  description:
    "Professional websites, social media management and smart digital solutions to help your business grow.",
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
