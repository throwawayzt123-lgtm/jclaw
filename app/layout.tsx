import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "remixicon/fonts/remixicon.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ParentGroup from "@/components/ParentGroup";
import JsonLd from "@/components/JsonLd";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppButton from "@/components/WhatsAppButton";
import { BRAND, OG_DEFAULT, SITE_URL, legalServiceSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jay-Cee Law Chamber | Lawyers in DHA Phase 6, Lahore",
    template: `%s | ${BRAND}`,
  },
  description:
    "Jay-Cee Law Chamber, Lahore: decisive courtroom advocacy across Pakistan's High Courts paired with discreet ADR — negotiation, mediation, arbitration and reconciliation.",
  applicationName: BRAND,
  authors: [{ name: BRAND, url: SITE_URL }],
  creator: BRAND,
  publisher: BRAND,
  category: "Legal Services",
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: BRAND,
    url: SITE_URL,
    title: "Jay-Cee Law Chamber | Lawyers in DHA Phase 6, Lahore",
    description:
      "Litigation and private ADR from a law chamber in DHA Phase 6, Lahore. Civil, criminal, corporate, family, commercial and banking law; mediation, arbitration and negotiation.",
    images: [{ url: OG_DEFAULT, width: 1200, height: 630, alt: `${BRAND} — Litigation & ADR, Lahore` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay-Cee Law Chamber | Lawyers in DHA Phase 6, Lahore",
    description: "Litigation and private ADR from a law chamber in DHA Phase 6, Lahore.",
    images: [OG_DEFAULT],
  },
  other: {
    "geo.region": "PK-PB",
    "geo.placename": "Lahore",
  },
};

export const viewport: Viewport = {
  themeColor: "#54161A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&display=swap"
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;filter:none!important}.scroll-progress{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-maroon focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd data={legalServiceSchema()} />
        <ScrollProgress />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <ParentGroup />
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
