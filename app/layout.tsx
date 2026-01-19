import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Global Site Metadata
 * (Tool-level metadata will override where needed)
 */
export const metadata: Metadata = {
  title: {
    default: "Image Tools – Free Online Image Utilities",
    template: "%s | Image Tools",
  },
  description:
    "Free online image tools to convert images to PDF, compress images, resize images, crop photos, and convert image formats.",
  applicationName: "Image Tools",
  metadataBase: new URL("https://your-domain.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Image Tools – Free Online Image Utilities",
    description:
      "Convert, compress, resize, crop, and convert images online. Fast, free, and privacy-friendly image tools.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          antialiased 
          bg-zinc-50 
          text-zinc-900
          dark:bg-black 
          dark:text-zinc-100
        `}
      >
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VK4N8941BP"
          strategy="afterInteractive"
        />
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8552731315210598"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {/* Header */}
        <Header />

        {/* Main Content */}
        <main
          className="
            mx-auto
            w-full
            max-w-7xl
            px-3
            sm:px-6
            lg:px-8
            min-h-[calc(100vh-128px)]
          "
        >
          {children}
        </main>
        {/* Vercel Analytics */}
        <Analytics />
        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
