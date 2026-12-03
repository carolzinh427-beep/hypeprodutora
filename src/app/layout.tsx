import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Graduate } from "next/font/google";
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

const graduate = Graduate({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-graduate",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://hypeprodutora.vercel.app";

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
    images: [defaultSiteConfig.hero.imageUrl],
  },
};

export const viewport: Viewport = {
  themeColor: "#080B14",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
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
          href="/videos/mobile-preloader.mp4"
          as="video"
          type="video/mp4"
          media="(max-width: 767px)"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${graduate.variable} antialiased bg-sheik-black text-sheik-text min-h-screen flex flex-col`}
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
