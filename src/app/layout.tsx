import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { defaultSiteConfig } from "@/data/site-config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import MobileVideoPreloader from "@/components/MobileVideoPreloader";
import FloatingKeffiyeh from "@/components/FloatingKeffiyeh";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://djcrsheik.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: `${defaultSiteConfig.brand.producerName} | ${defaultSiteConfig.brand.artistName}`,
  description: defaultSiteConfig.hero.subheadline,
  openGraph: {
    title: `${defaultSiteConfig.brand.producerName} | ${defaultSiteConfig.brand.artistName}`,
    description: defaultSiteConfig.hero.subheadline,
    url: SITE_URL,
    siteName: defaultSiteConfig.brand.producerName,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/og-hype.jpg",
        width: 1200,
        height: 630,
        alt: defaultSiteConfig.brand.producerName,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${defaultSiteConfig.brand.producerName} | ${defaultSiteConfig.brand.artistName}`,
    description: defaultSiteConfig.hero.subheadline,
    images: ["/images/og-hype.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#080B14",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          href="/videos/preloader-v4.webp"
          as="image"
          type="image/webp"
          media="(max-width: 767px)"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-sheik-black text-sheik-text min-h-screen flex flex-col`}
      >
        <MobileVideoPreloader />
        <FloatingKeffiyeh />
        <Header config={defaultSiteConfig} />
        <div className="flex-1">{children}</div>
        <Footer config={defaultSiteConfig} />
        <MobileActionBar config={defaultSiteConfig} />
      </body>
    </html>
  );
}
