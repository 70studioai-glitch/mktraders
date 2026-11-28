import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { COMPANY } from "@/lib/company";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mktradersewaste.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MK Traders E-Waste | MPCB Consented & CPCB EPR Registered Recycler",
    template: "%s | MK Traders E-Waste",
  },
  description:
    "Authorized B2B e-waste recycling, corporate IT asset disposal (ITAD), and copper & cable scrap processing in Thane, Maharashtra. MPCB Consented (400 MT/A E-Waste, 1000 MT/A Cable) & CPCB EPR Registered.",
  keywords: [
    "MK Traders E-Waste",
    "E-Waste Recycling Thane",
    "MPCB Authorized E-Waste Recycler Maharashtra",
    "CPCB EPR Registered Recycler",
    "Corporate IT Asset Disposal India",
    "Copper and Cable Recycling Thane",
    "Bulk E-Waste Pickup Navi Mumbai",
    "Scrap Cable Processing Maharashtra",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "MK Traders E-Waste",
    title: "MK Traders E-Waste | Responsible E-Waste & Copper Cable Recycling",
    description:
      "MPCB Consented and CPCB EPR Registered B2B e-waste recycling, IT asset disposal, and copper/aluminium cable processing in Thane, Maharashtra.",
    images: [
      {
        url: "/images/hero-facility.jpg",
        width: 1200,
        height: 675,
        alt: "MK Traders E-Waste Recycling Facility in Thane, Maharashtra",
      },
    ],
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "RecyclingCenter",
    name: COMPANY.fullBrandName,
    legalName: COMPANY.legalName,
    url: siteUrl,
    logo: `${siteUrl}/images/mk-traders-logo.jpeg`,
    image: `${siteUrl}/images/hero-facility.jpg`,
    telephone: COMPANY.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.line1,
      addressLocality: "Valivali",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: ["Thane", "Navi Mumbai", "Mumbai", "Maharashtra", "India"],
    description:
      "MPCB Consented and CPCB EPR Registered corporate e-waste recycling, IT asset disposal, and copper & aluminium cable processing facility.",
  };

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
