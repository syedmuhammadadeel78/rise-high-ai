import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/app/globals.css";
import { siteConfig } from "@/data/site";

const sora = localFont({
  src: "./fonts/sora-latin.woff2",
  display: "swap",
  variable: "--font-sora",
  weight: "100 800"
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  display: "swap",
  variable: "--font-manrope",
  weight: "200 800"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Rise High AI | Automating Businesses. Accelerating Growth.",
    template: "%s | Rise High AI"
  },
  description: siteConfig.description,
  keywords: [
    "AI automation",
    "business automation",
    "n8n",
    "GoHighLevel",
    "AI workflows",
    "CRM automation"
  ],
  openGraph: {
    title: "Rise High AI",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: "/images/og-cover.svg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Rise High AI",
    description: siteConfig.description,
    images: ["/images/og-cover.svg"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
