import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Energia Masr | Powering Egypt's Sustainable Future — إنيرجيا مصر",
    template: "%s | Energia Masr",
  },
  description:
    "Energia Masr (إنيرجيا مصر) is an Egyptian energy solutions company delivering solar energy, electrical infrastructure, power distribution, and turnkey EPC projects for industrial, commercial, and government clients across Egypt.",
  keywords: [
    "Energia Masr",
    "إنيرجيا مصر",
    "energy company Egypt",
    "solar energy Egypt",
    "EPC contractor Egypt",
    "electrical infrastructure",
    "power distribution",
    "renewable energy Egypt",
    "energy efficiency",
    "solar EPC",
    "industrial electrical works",
    "smart energy systems",
  ],
  authors: [{ name: "Energia Masr" }],
  creator: "Energia Masr",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_EG",
    url: siteConfig.url,
    siteName: "Energia Masr",
    title: "Energia Masr | Powering Egypt's Sustainable Future",
    description:
      "Solar energy, electrical infrastructure, and turnkey EPC solutions for industry, government, and commercial developments across Egypt.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Energia Masr — solar energy plant in Egypt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Energia Masr | Powering Egypt's Sustainable Future",
    description:
      "Solar energy, electrical infrastructure, and turnkey EPC solutions across Egypt.",
    images: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&h=630&q=80",
    ],
    creator: "@energiamasr",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#062B4F",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Energia Masr",
  alternateName: "إنيرجيا مصر",
  url: siteConfig.url,
  email: siteConfig.email,
  description:
    "Egyptian energy solutions company delivering solar energy, electrical infrastructure, and turnkey EPC projects.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressRegion: "Giza",
    streetAddress: "Smart Village, Cairo–Alexandria Desert Road",
  },
  sameAs: [
    siteConfig.social.linkedin,
    siteConfig.social.facebook,
    siteConfig.social.twitter,
    siteConfig.social.instagram,
  ],
  areaServed: "Egypt",
  knowsAbout: [
    "Solar Energy",
    "Electrical Infrastructure",
    "EPC Projects",
    "Power Distribution",
    "Energy Efficiency",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${inter.variable} ${cairo.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
