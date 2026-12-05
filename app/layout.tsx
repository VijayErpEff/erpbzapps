import type { Metadata, Viewport } from "next";
import { Archivo, Public_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE_DESCRIPTION } from "@/lib/constants";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-display",
});

const text = Public_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-text",
});

const BASE_URL = "https://erpbizapps.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "ERP Biz Apps: Business Central, Salesforce and AI consulting",
    template: "%s | ERP Biz Apps",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Business Central consulting",
    "Business Central implementation partner",
    "Salesforce consulting for small business",
    "ERP for SMB",
    "custom ERP development",
    "Business Central customization",
    "Salesforce integration services",
    "ERP implementation services",
    "Business Central migration",
    "managed ERP services",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "ERP Biz Apps",
    title: "ERP Biz Apps: Business Central, Salesforce and AI consulting",
    description: SITE_DESCRIPTION,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ERP Biz Apps: Business Central, Salesforce and AI consulting" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ERP Biz Apps: Business Central, Salesforce and AI consulting",
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export const viewport: Viewport = {
  themeColor: "#15633f",
};

function JsonLd() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "ERP Business Apps, LLC",
      description: SITE_DESCRIPTION,
      url: BASE_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "1497 Main Street #315",
        addressLocality: "Dunedin",
        addressRegion: "FL",
        postalCode: "34698",
        addressCountry: "US",
      },
      email: "info@erpbizapps.com",
      telephone: "+1-571-439-6243",
      image: "https://erpbizapps.com/opengraph-image",
      priceRange: "$$",
      openingHours: "Mo-Fr 09:00-18:00",
      areaServed: {
        "@type": "Country",
        name: "United States",
      },
      serviceType: [
        "ERP Consulting",
        "CRM Implementation",
        "Microsoft Dynamics 365 Business Central",
        "Salesforce Solutions",
        "AI and Agent Implementation",
        "Custom Application Development",
        "System Integration",
      ],
      knowsAbout: [
        "Microsoft Dynamics 365 Business Central",
        "Salesforce",
        "ERP implementation",
        "Prepayment accounting",
        "Microsoft Copilot for Business Central",
        "Business Central agents",
        "Salesforce Agentforce",
        "AI agents for ERP and CRM",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "ERP Biz Apps",
      url: BASE_URL,
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <head>
        <JsonLd />
        {/* Reveal animations start hidden only when JS runs; see globals.css */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
          <a href="#main-content" className="skip-to-content">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
      </body>
    </html>
  );
}
