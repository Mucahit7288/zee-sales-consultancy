import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { siteConfig } from "@/config/site";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1220",
};

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} | Business & Coaching Services in Essex & London`,
  description:
    "Practical B2B sales consultancy, hands-on sales support, executive business coaching, and personal consultancy based in Canvey Island, Essex — serving London and the UK.",
  keywords: [
    "sales consultancy Essex",
    "business coaching Canvey Island",
    "sales support London",
    "executive coaching UK",
    "Zee Sales Consultancy",
    "Mehmet Hasan Akdogan",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description:
      "Direct sales consultancy, business development support, and confidential one-to-one coaching by Mehmet Hasan Akdogan. Based in Essex, serving London & UK-wide.",
    siteName: siteConfig.brand.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink-body antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-obsidian focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="never">{children}</MotionConfig>
      </body>
    </html>
  );
}
